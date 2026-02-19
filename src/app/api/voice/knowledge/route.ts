import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { sanitizeResponse, FALLBACK_MESSAGES } from "@/lib/chat/sanitize";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 30;

/**
 * ElevenLabs Server Tool webhook for knowledge base queries
 *
 * This endpoint is called by the ElevenLabs agent when it needs
 * information from the knowledge base. It forwards the query to
 * the same n8n webhook used by the chatbot.
 *
 * Endpoint: POST /api/voice/knowledge
 * Auth: ElevenLabs HMAC signature verification
 * Payload: { query: string, conversation_id?: string }
 * Response: { answer: string }
 */

// Default to the known Chat Trigger for workflow: "AI agent chat - chatbot website"
const DEFAULT_N8N_CHAT_WEBHOOK_URL =
  "https://your-n8n-instance.example.com/webhook/bb047cda-c3a5-4515-bdc3-42ce2bc6586d/chat";

// =============================================================================
// ElevenLabs Signature Verification
// =============================================================================

/**
 * Verify ElevenLabs webhook signature
 * Format: "t=timestamp,v0=hash"
 */
function verifySignature(
  signature: string | null,
  body: string,
  secret: string,
): { valid: boolean; error?: string } {
  if (!signature) {
    return { valid: false, error: "Missing signature" };
  }

  const signatureParts = signature.split(",");
  const timestampPart = signatureParts.find((s) => s.startsWith("t="));
  const hashPart = signatureParts.find((s) => s.startsWith("v0="));

  if (!timestampPart || !hashPart) {
    return { valid: false, error: "Invalid signature format" };
  }

  const timestamp = parseInt(timestampPart.substring(2));
  const receivedHash = hashPart.substring(3);

  // Validate timestamp (within 5 minutes)
  const now = Math.floor(Date.now() / 1000);
  if (Math.abs(now - timestamp) > 300) {
    return { valid: false, error: "Timestamp too old" };
  }

  // Verify HMAC
  const fullPayload = `${timestamp}.${body}`;
  const computedHash = crypto
    .createHmac("sha256", secret)
    .update(fullPayload)
    .digest("hex");

  if (computedHash !== receivedHash) {
    return { valid: false, error: "Invalid signature" };
  }

  return { valid: true };
}

// =============================================================================
// n8n Integration
// =============================================================================

function normalizeN8nChatWebhookUrl(raw: string) {
  const url = new URL(raw);
  if (!url.pathname.endsWith("/chat")) {
    url.pathname = url.pathname.replace(/\/$/, "") + "/chat";
  }
  return url;
}

interface ServerToolRequest {
  query: string;
  conversation_id?: string;
  metadata?: Record<string, unknown>;
}

export async function POST(request: NextRequest) {
  const webhookSecret = process.env.ELEVENLABS_WEBHOOK_SECRET;

  // Verify signature if secret is configured
  if (webhookSecret) {
    const signature = request.headers.get("elevenlabs-signature");
    const body = await request.text();

    const verification = verifySignature(signature, body, webhookSecret);
    if (!verification.valid) {
      console.error(
        "[Voice KB] Signature verification failed:",
        verification.error,
      );
      return NextResponse.json({ error: verification.error }, { status: 401 });
    }

    // Parse body after verification
    let payload: ServerToolRequest;
    try {
      payload = JSON.parse(body);
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON payload" },
        { status: 400 },
      );
    }

    return handleKnowledgeQuery(payload);
  }

  // No secret configured - parse body directly (development mode)
  let payload: ServerToolRequest;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload" },
      { status: 400 },
    );
  }

  return handleKnowledgeQuery(payload);
}

async function handleKnowledgeQuery(payload: ServerToolRequest) {
  const { query, conversation_id, metadata } = payload;

  if (!query || typeof query !== "string") {
    return NextResponse.json(
      { error: "Missing or invalid query parameter" },
      { status: 400 },
    );
  }

  const n8nWebhookUrlRaw =
    process.env.N8N_CHAT_WEBHOOK_URL ?? DEFAULT_N8N_CHAT_WEBHOOK_URL;
  const n8nWebhookUrl = normalizeN8nChatWebhookUrl(n8nWebhookUrlRaw);

  try {
    // Call n8n Chat Trigger webhook
    n8nWebhookUrl.searchParams.set("action", "sendMessage");

    const n8nResponse = await fetch(n8nWebhookUrl.toString(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        action: "sendMessage",
        chatInput: query,
        sessionId: conversation_id || `voice-${Date.now()}`,
        metadata: {
          ...metadata,
          source: "voice_agent",
          locale: "no",
        },
      }),
    });

    if (!n8nResponse.ok) {
      console.error("[Voice KB] n8n webhook error:", n8nResponse.status);
      return NextResponse.json(
        {
          answer:
            "Beklager, jeg kunne ikke hente informasjon akkurat nå. " +
            "Prøv igjen eller kontakt post@volterra.example.com for hjelp.",
        },
        { status: 200 }, // Return 200 so agent gets the message
      );
    }

    // Parse n8n response
    const responseText = await n8nResponse.text();
    let assistantText = "";

    try {
      const parsed = JSON.parse(responseText);
      const data = Array.isArray(parsed) ? parsed[0] : parsed;
      assistantText =
        data?.output ??
        data?.text ??
        data?.reply ??
        data?.message ??
        (typeof data === "string" ? data : JSON.stringify(data));
    } catch {
      assistantText =
        responseText || "Beklager, jeg kunne ikke generere et svar.";
    }

    // Sanitize response (use "voice" context for appropriate fallback messages)
    const { sanitized, hadIssues } = sanitizeResponse(assistantText, "voice");
    if (hadIssues) {
      console.warn("[Voice KB] Response was sanitized");
    }

    // Return answer for ElevenLabs agent
    return NextResponse.json({ answer: sanitized });
  } catch (error) {
    console.error("[Voice KB] Error:", error);
    return NextResponse.json(
      {
        answer: FALLBACK_MESSAGES.voice_error,
      },
      { status: 200 },
    );
  }
}
