"use client";

import { useConversation } from "@elevenlabs/react";
import { useState, useCallback, useRef, useEffect } from "react";

export type VoiceStatus = "disconnected" | "connecting" | "connected" | "error";

export type AgentMode = "listening" | "speaking";

export interface TranscriptEntry {
  role: "user" | "assistant";
  text: string;
  timestamp: number;
}

interface UseVoiceConversationReturn {
  status: VoiceStatus;
  agentMode: AgentMode;
  isSpeaking: boolean;
  error: string | null;
  conversationId: string | null;
  transcript: TranscriptEntry[];
  lastAgentMessage: string | null;
  startCall: () => Promise<void>;
  endCall: () => void;
  clearTranscript: () => void;
}

const TRANSCRIPT_KEY = "volterra-voice-transcript";
const MAX_TRANSCRIPT_ENTRIES = 50;

/**
 * Load transcript from localStorage
 */
function loadTranscript(): TranscriptEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const saved = localStorage.getItem(TRANSCRIPT_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      // Only keep recent entries (last 24 hours)
      const dayAgo = Date.now() - 24 * 60 * 60 * 1000;
      return parsed.filter((e: TranscriptEntry) => e.timestamp > dayAgo);
    }
  } catch {
    // Ignore parse errors
  }
  return [];
}

/**
 * Save transcript to localStorage
 */
function saveTranscript(entries: TranscriptEntry[]) {
  if (typeof window === "undefined") return;
  try {
    // Keep only recent entries
    const toSave = entries.slice(-MAX_TRANSCRIPT_ENTRIES);
    localStorage.setItem(TRANSCRIPT_KEY, JSON.stringify(toSave));
  } catch {
    // Ignore storage errors
  }
}

/**
 * Wrapper hook for ElevenLabs useConversation
 *
 * Handles:
 * - Token fetching from /api/voice/token
 * - WebRTC session management
 * - Status tracking
 * - Transcript storage
 * - Error handling
 */
export function useVoiceConversation(): UseVoiceConversationReturn {
  const [status, setStatus] = useState<VoiceStatus>("disconnected");
  const [agentMode, setAgentMode] = useState<AgentMode>("listening");
  const [error, setError] = useState<string | null>(null);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([]);
  const [lastAgentMessage, setLastAgentMessage] = useState<string | null>(null);

  // Load transcript on mount
  useEffect(() => {
    const saved = loadTranscript();
    if (saved.length > 0) {
      setTranscript(saved);
      // Find last agent message
      const lastAgent = [...saved].reverse().find((e) => e.role === "assistant");
      if (lastAgent) {
        setLastAgentMessage(lastAgent.text);
      }
    }
  }, []);

  // Ref to track current transcript for message handlers
  const transcriptRef = useRef(transcript);
  transcriptRef.current = transcript;

  const addTranscriptEntry = useCallback(
    (role: "user" | "assistant", text: string) => {
      const entry: TranscriptEntry = {
        role,
        text,
        timestamp: Date.now(),
      };
      setTranscript((prev) => {
        const next = [...prev, entry];
        saveTranscript(next);
        return next;
      });
      if (role === "assistant") {
        setLastAgentMessage(text);
      }
    },
    []
  );

  const conversation = useConversation({
    onConnect: () => {
      console.log("[Voice] Connected");
      setStatus("connected");
      setError(null);
    },
    onDisconnect: () => {
      console.log("[Voice] Disconnected");
      setStatus("disconnected");
      setAgentMode("listening");
      setConversationId(null);
    },
    onError: (err: string | Error | unknown) => {
      console.error("[Voice] Error:", err);
      let errorMessage = "Connection error";
      if (typeof err === "string") {
        errorMessage = err;
      } else if (err instanceof Error) {
        errorMessage = err.message;
      }
      setError(errorMessage);
      setStatus("error");
    },
    onModeChange: (mode) => {
      console.log("[Voice] Mode changed:", mode.mode);
      setAgentMode(mode.mode as AgentMode);
    },
    // Handle agent chat response parts for transcript
    onAgentChatResponsePart: (part) => {
      // Agent response parts contain text content
      if (part && typeof part === "object" && "text" in part && part.text) {
        addTranscriptEntry("assistant", part.text as string);
      }
    },
  });

  const startCall = useCallback(async () => {
    setStatus("connecting");
    setError(null);

    try {
      // Request microphone permission first
      await navigator.mediaDevices.getUserMedia({ audio: true });

      // Fetch conversation token from our API
      const response = await fetch("/api/voice/token", { method: "POST" });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || "Failed to get voice token");
      }

      const { token } = await response.json();

      if (!token) {
        throw new Error("No token received");
      }

      // Start WebRTC session
      const id = await conversation.startSession({
        conversationToken: token,
        connectionType: "webrtc",
      });

      setConversationId(id);
      console.log("[Voice] Session started:", id);
    } catch (err) {
      console.error("[Voice] Failed to start call:", err);

      // Provide user-friendly error messages in Norwegian
      let errorMessage = "Kunne ikke starte samtalen";

      if (err instanceof Error) {
        if (
          err.name === "NotAllowedError" ||
          err.message.includes("permission")
        ) {
          errorMessage =
            "Mikrofontilgang ble nektet. Vennligst tillat mikrofontilgang i nettleseren.";
        } else if (err.message.includes("token")) {
          errorMessage = "Kunne ikke koble til stemmeagenten. Prøv igjen.";
        } else {
          errorMessage = err.message;
        }
      }

      setError(errorMessage);
      setStatus("error");
    }
  }, [conversation]);

  const endCall = useCallback(() => {
    conversation.endSession();
    setStatus("disconnected");
    setAgentMode("listening");
    setConversationId(null);
  }, [conversation]);

  const clearTranscript = useCallback(() => {
    setTranscript([]);
    setLastAgentMessage(null);
    if (typeof window !== "undefined") {
      localStorage.removeItem(TRANSCRIPT_KEY);
    }
  }, []);

  return {
    status,
    agentMode,
    isSpeaking: agentMode === "speaking",
    error,
    conversationId,
    transcript,
    lastAgentMessage,
    startCall,
    endCall,
    clearTranscript,
  };
}
