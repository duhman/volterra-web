"use client";

import { PhoneIcon, PhoneOffIcon, Loader2Icon, MessageSquareIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useVoiceConversation } from "./hooks/useVoiceConversation";
import {
  trackVoiceStart,
  trackVoiceEnd,
  trackVoiceError,
  trackVoiceHandoff,
} from "@/lib/chat/analytics";
import { useCallback, useRef, useEffect } from "react";

interface VoiceModeProps {
  /** Callback to switch to chat mode */
  onSwitchToChat?: () => void;
}

/**
 * Voice calling interface for ElevenLabs Conversational AI
 *
 * States:
 * - disconnected: Show "Start samtale" button
 * - connecting: Show loading spinner
 * - connected.listening: Show pulse animation, "Lytter..."
 * - connected.speaking: Show wave animation, "Assistenten snakker..."
 * - error: Show error message with retry button
 *
 * Features:
 * - Live transcript display
 * - Chat handoff button
 */
export default function VoiceMode({ onSwitchToChat }: VoiceModeProps) {
  const {
    status,
    agentMode,
    startCall,
    endCall,
    error,
    transcript,
    lastAgentMessage,
    conversationId,
  } = useVoiceConversation();

  const isConnected = status === "connected";
  const isConnecting = status === "connecting";
  const isDisconnected = status === "disconnected" || status === "error";
  const hasTranscript = transcript.length > 0 || lastAgentMessage;

  // Track call duration
  const callStartTime = useRef<number | null>(null);

  // Track when call starts/ends
  useEffect(() => {
    if (status === "connected" && !callStartTime.current) {
      callStartTime.current = Date.now();
      trackVoiceStart(conversationId);
    } else if (status === "disconnected" && callStartTime.current) {
      const duration = Math.round((Date.now() - callStartTime.current) / 1000);
      trackVoiceEnd(conversationId, duration, transcript.length);
      callStartTime.current = null;
    }
  }, [status, conversationId, transcript.length]);

  // Track errors
  useEffect(() => {
    if (error) {
      trackVoiceError(error);
    }
  }, [error]);

  // Handle handoff with tracking
  const handleSwitchToChat = useCallback(() => {
    trackVoiceHandoff(conversationId);
    onSwitchToChat?.();
  }, [onSwitchToChat, conversationId]);

  return (
    <div className="flex flex-col h-full bg-gallery/30">
      {/* Main content area */}
      <div className="flex-1 flex flex-col items-center justify-center gap-6 p-8">
        {/* Status indicator circle */}
        <div className="relative">
          <div
            className={cn(
              "size-28 rounded-full flex items-center justify-center transition-all duration-300",
              // Disconnected state
              isDisconnected && "bg-muted",
              // Connecting state
              isConnecting && "bg-castro/10",
              // Connected - listening state
              isConnected && agentMode === "listening" && "bg-green-100",
              // Connected - speaking state
              isConnected && agentMode === "speaking" && "bg-castro/20"
            )}
          >
            {/* Pulse animation ring for connected state */}
            {isConnected && (
              <div
                className={cn(
                  "absolute inset-0 rounded-full animate-ping opacity-30",
                  agentMode === "listening" ? "bg-green-400" : "bg-castro"
                )}
                style={{ animationDuration: "2s" }}
              />
            )}

            {/* Icon */}
            {isConnecting ? (
              <Loader2Icon className="size-10 text-castro animate-spin" />
            ) : (
              <PhoneIcon
                className={cn(
                  "size-10 transition-colors",
                  isDisconnected && "text-muted-foreground",
                  isConnected && agentMode === "listening" && "text-green-600",
                  isConnected && agentMode === "speaking" && "text-castro"
                )}
              />
            )}
          </div>
        </div>

        {/* Status text */}
        <div className="text-center space-y-1">
          <p className="text-lg font-medium text-dark">
            {isConnecting && "Kobler til..."}
            {isConnected && agentMode === "listening" && "Lytter..."}
            {isConnected && agentMode === "speaking" && "Assistenten snakker..."}
            {status === "disconnected" && "Ring for hjelp"}
            {status === "error" && "Tilkobling feilet"}
          </p>

          {isConnected && (
            <p className="text-sm text-muted-foreground">
              {agentMode === "listening"
                ? "Si hva du trenger hjelp med"
                : "Vent mens assistenten svarer"}
            </p>
          )}

          {error && (
            <p className="text-sm text-destructive mt-2 max-w-[280px]">{error}</p>
          )}
        </div>

        {/* Action buttons */}
        <div className="flex gap-3">
          {!isConnected ? (
            <Button
              onClick={startCall}
              disabled={isConnecting}
              size="lg"
              className="bg-castro hover:bg-castro/90 text-white px-8"
            >
              {isConnecting ? (
                <>
                  <Loader2Icon className="mr-2 size-5 animate-spin" />
                  Kobler til...
                </>
              ) : (
                <>
                  <PhoneIcon className="mr-2 size-5" />
                  Start samtale
                </>
              )}
            </Button>
          ) : (
            <Button
              onClick={endCall}
              variant="destructive"
              size="lg"
              className="px-8"
            >
              <PhoneOffIcon className="mr-2 size-5" />
              Avslutt
            </Button>
          )}
        </div>

        {/* Helper text */}
        <p className="text-xs text-muted-foreground text-center max-w-[280px]">
          {isDisconnected && !hasTranscript && (
            <>
              Vår stemmeassistent kan hjelpe deg med spørsmål om elbillading,
              priser og installasjon.
            </>
          )}
          {isConnected && (
            <>
              Snakk tydelig og vent på svar. Trykk &quot;Avslutt&quot; når du er
              ferdig.
            </>
          )}
        </p>
      </div>

      {/* Transcript section (shown when there's content) */}
      {hasTranscript && (
        <div className="border-t bg-background p-4 space-y-3">
          {/* Last agent message */}
          {lastAgentMessage && (
            <div className="space-y-1.5">
              <p className="text-[10px] uppercase tracking-wider font-semibold text-muted-foreground">
                Siste svar
              </p>
              <p className="text-sm text-foreground bg-muted/50 rounded-lg p-3 line-clamp-3">
                {lastAgentMessage}
              </p>
            </div>
          )}

          {/* Transcript summary */}
          {transcript.length > 0 && (
            <div className="space-y-1.5">
              <p className="text-[10px] uppercase tracking-wider font-semibold text-muted-foreground">
                Samtalelogg ({transcript.length} meldinger)
              </p>
              <div className="max-h-20 overflow-y-auto text-xs text-muted-foreground space-y-1">
                {transcript.slice(-3).map((entry, i) => (
                  <p key={i} className={cn(entry.role === "user" && "text-right")}>
                    <span className="font-medium">
                      {entry.role === "user" ? "Du: " : "Assistent: "}
                    </span>
                    {entry.text.slice(0, 100)}
                    {entry.text.length > 100 && "..."}
                  </p>
                ))}
              </div>
            </div>
          )}

          {/* Continue in chat button */}
          {onSwitchToChat && (
            <Button
              onClick={handleSwitchToChat}
              variant="outline"
              className="w-full"
              size="sm"
            >
              <MessageSquareIcon className="mr-2 size-4" />
              Fortsett i chat
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
