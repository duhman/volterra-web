import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/**
 * Generate WebRTC conversation token for ElevenLabs private agent
 *
 * Endpoint: POST /api/voice/token
 * Returns: { token: string }
 *
 * This token is short-lived and allows the client to start a
 * WebRTC conversation with the ElevenLabs agent without exposing
 * the API key.
 */
export async function POST() {
  const apiKey = process.env.ELEVENLABS_API_KEY;
  const agentId = process.env.ELEVENLABS_AGENT_ID;

  if (!apiKey || !agentId) {
    console.error(
      "[Voice Token] Missing ELEVENLABS_API_KEY or ELEVENLABS_AGENT_ID",
    );
    return NextResponse.json(
      { error: "Voice agent not configured" },
      { status: 503 },
    );
  }

  try {
    // Request conversation token from ElevenLabs API
    // Docs: https://elevenlabs.io/docs/api-reference/conversational-ai/conversation-token
    const response = await fetch(
      `https://api.elevenlabs.io/v1/convai/conversation/token?agent_id=${agentId}`,
      {
        method: "GET",
        headers: {
          "xi-api-key": apiKey,
        },
      },
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error(
        "[Voice Token] ElevenLabs API error:",
        response.status,
        errorText,
      );
      return NextResponse.json(
        { error: "Failed to get conversation token" },
        { status: 502 },
      );
    }

    const data = await response.json();

    // ElevenLabs returns { token: string }
    if (!data.token) {
      console.error("[Voice Token] No token in response:", data);
      return NextResponse.json(
        { error: "Invalid token response" },
        { status: 502 },
      );
    }

    return NextResponse.json({ token: data.token });
  } catch (error) {
    console.error("[Voice Token] Error fetching token:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
