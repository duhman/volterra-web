import {
  createUIMessageStream,
  createUIMessageStreamResponse,
  generateId,
  type UIMessage,
} from "ai";
import { sanitizeResponse, FALLBACK_MESSAGES } from "@/lib/chat/sanitize";
import {
  N8nChatResponseSchema,
  UIElementSchema,
  CATALOG_COMPONENTS,
  type UIElement,
  type N8nChatResponse,
} from "@/components/chat/json-render";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 60;

// Default to the known Chat Trigger for workflow: "AI agent chat - chatbot website"
const DEFAULT_N8N_CHAT_WEBHOOK_URL =
  "https://your-n8n-instance.example.com/webhook/your-webhook-id/chat";

// Feature flag: enable structured UI rendering (set via env or query param)
const ENABLE_STRUCTURED_UI = process.env.ENABLE_CHAT_STRUCTURED_UI === "true";

// =============================================================================
// Helpers
// =============================================================================

function normalizeN8nChatWebhookUrl(raw: string) {
  const url = new URL(raw);
  if (!url.pathname.endsWith("/chat")) {
    url.pathname = url.pathname.replace(/\/$/, "") + "/chat";
  }
  return url;
}

/**
 * Validate UI elements against catalog
 * Only allow components that are in our approved list
 */
function validateUIElements(elements: unknown[]): UIElement[] | null {
  try {
    const validated: UIElement[] = [];
    for (const el of elements) {
      const parsed = UIElementSchema.safeParse(el);
      if (!parsed.success) {
        console.warn("[Chat] Invalid UI element:", parsed.error);
        return null;
      }
      // Check component is in catalog
      if (
        !CATALOG_COMPONENTS.includes(
          parsed.data.type as (typeof CATALOG_COMPONENTS)[number],
        )
      ) {
        console.warn("[Chat] Unknown component type:", parsed.data.type);
        return null;
      }
      // Cast to UIElement (schema validates structure, interface defines shape)
      validated.push(parsed.data as unknown as UIElement);
    }
    return validated;
  } catch {
    return null;
  }
}

/**
 * Parse n8n response with support for extended format
 */
function parseN8nResponse(responseText: string): N8nChatResponse {
  try {
    const parsed = JSON.parse(responseText);
    const data = Array.isArray(parsed) ? parsed[0] : parsed;

    // Try to parse as extended format first
    const extendedParse = N8nChatResponseSchema.safeParse(data);
    if (extendedParse.success) {
      return extendedParse.data;
    }

    // Fallback: extract text from known keys
    const text =
      data?.output ??
      data?.text ??
      data?.reply ??
      data?.message ??
      (typeof data === "string" ? data : JSON.stringify(data));

    return { reply: text };
  } catch {
    return {
      reply: responseText || "Beklager, jeg kunne ikke generere et svar.",
    };
  }
}

/**
 * Simulate incremental text streaming for better UX
 * Breaks text into natural chunks (sentences/phrases)
 */
async function* streamTextIncrementally(text: string): AsyncGenerator<string> {
  // Split on sentence boundaries and newlines while preserving them
  const chunks = text.split(/(?<=[.!?\n])\s+/);

  for (const chunk of chunks) {
    if (chunk.trim()) {
      yield chunk + " ";
      // Small delay between chunks for natural feel
      await new Promise((r) => setTimeout(r, 15 + Math.random() * 25));
    }
  }
}

// =============================================================================
// Request/Response Types
// =============================================================================

type ChatRequestBody = {
  messages: UIMessage[];
  sessionId: string;
  metadata?: {
    pageUrl?: string;
    locale?: string;
    enableStructuredUI?: boolean;
  };
};

// =============================================================================
// POST Handler
// =============================================================================

export async function POST(request: Request) {
  const n8nWebhookUrlRaw =
    process.env.N8N_CHAT_WEBHOOK_URL ?? DEFAULT_N8N_CHAT_WEBHOOK_URL;
  const n8nWebhookUrl = normalizeN8nChatWebhookUrl(n8nWebhookUrlRaw);

  let body: ChatRequestBody;
  try {
    body = await request.json();
  } catch {
    return new Response("Invalid JSON body", { status: 400 });
  }

  const { messages, sessionId, metadata } = body;

  // Feature flag can be overridden per-request
  const enableStructuredUI =
    metadata?.enableStructuredUI ?? ENABLE_STRUCTURED_UI;

  // Extract last user text from messages parts
  const lastUserMessage = [...messages]
    .reverse()
    .find((m) => m.role === "user");
  const chatInput =
    lastUserMessage?.parts
      ?.flatMap((part) => (part.type === "text" ? [part.text] : []))
      .map((t) => t.trim())
      .filter(Boolean)
      .join("\n") ?? "";

  if (!chatInput) {
    return new Response("No user message found", { status: 400 });
  }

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
        chatInput,
        sessionId,
        metadata: {
          ...metadata,
          // Tell n8n we can handle structured UI
          supportsStructuredUI: enableStructuredUI,
        },
      }),
    });

    if (!n8nResponse.ok) {
      throw new Error(`n8n webhook error: ${n8nResponse.status}`);
    }

    // Parse n8n response
    const responseText = await n8nResponse.text();
    const n8nData = parseN8nResponse(responseText);

    // Get text content (use first available)
    const rawText =
      n8nData.reply ?? n8nData.output ?? n8nData.text ?? n8nData.message ?? "";

    // Sanitize text content
    const { sanitized: safeText, hadIssues } = sanitizeResponse(
      rawText,
      "chat",
    );
    if (hadIssues) {
      console.warn("[Chat] Response was sanitized due to blocked content");
    }

    // Validate UI elements if present and feature enabled
    let validUI: UIElement[] | null = null;
    if (enableStructuredUI && n8nData.ui && Array.isArray(n8nData.ui)) {
      validUI = validateUIElements(n8nData.ui);
      if (!validUI) {
        console.warn("[Chat] UI validation failed, falling back to text");
      }
    }

    // Build quick replies if present
    const quickReplies = n8nData.quickReplies;

    // Build sources if present
    const sources = n8nData.sources;

    // Return AI SDK UI message stream with incremental text + optional data parts
    return createUIMessageStreamResponse({
      status: 200,
      stream: createUIMessageStream({
        execute: async ({ writer }) => {
          const messageId = generateId();
          const textPartId = generateId();

          writer.write({ type: "start", messageId });

          // Stream text content incrementally for better UX
          writer.write({ type: "text-start", id: textPartId });

          for await (const chunk of streamTextIncrementally(safeText)) {
            writer.write({ type: "text-delta", id: textPartId, delta: chunk });
          }

          writer.write({ type: "text-end", id: textPartId });

          // Add structured UI as data part if valid
          if (validUI && validUI.length > 0) {
            writer.write({
              type: "data-ui" as const,
              data: validUI,
            });
          }

          // Add sources as data part
          if (sources && sources.length > 0) {
            writer.write({
              type: "data-sources" as const,
              data: sources,
            });
          }

          // Add quick replies as data part
          if (quickReplies && quickReplies.length > 0) {
            writer.write({
              type: "data-quickReplies" as const,
              data: quickReplies,
            });
          }

          writer.write({ type: "finish" });
        },
      }),
    });
  } catch (error) {
    console.error("Chat API error:", error);

    // Return error as a streamed message
    return createUIMessageStreamResponse({
      status: 200,
      stream: createUIMessageStream({
        execute: async ({ writer }) => {
          const messageId = generateId();
          const textPartId = generateId();

          writer.write({ type: "start", messageId });
          writer.write({ type: "text-start", id: textPartId });
          writer.write({
            type: "text-delta",
            id: textPartId,
            delta: FALLBACK_MESSAGES.error,
          });
          writer.write({ type: "text-end", id: textPartId });
          writer.write({ type: "finish" });
        },
      }),
    });
  }
}
