"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { MessageSquareIcon, ExternalLinkIcon } from "lucide-react";
import {
  Conversation,
  ConversationContent,
  ConversationEmptyState,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import {
  Message,
  MessageContent,
  MessageResponse,
} from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputTextarea,
  PromptInputFooter,
  PromptInputSubmit,
} from "@/components/ai-elements/prompt-input";
import { Loader } from "@/components/ai-elements/loader";
import { ChatUIRenderer, type UIElement } from "./json-render";

const SESSION_KEY = "volterra-chat-session-id";
const STRUCTURED_UI_KEY = "volterra-chat-structured-ui";

function generateSessionId() {
  return `session-${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
}

function getOrCreateSessionId() {
  if (typeof window === "undefined") return generateSessionId();

  let sessionId = localStorage.getItem(SESSION_KEY);
  if (!sessionId) {
    sessionId = generateSessionId();
    localStorage.setItem(SESSION_KEY, sessionId);
  }
  return sessionId;
}

function getStructuredUIPreference(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(STRUCTURED_UI_KEY) === "true";
}

// =============================================================================
// Helper: Extract data parts from message
// =============================================================================

function extractDataParts(message: UIMessage): {
  ui?: UIElement[];
  sources?: Array<{ title: string; url?: string }>;
  quickReplies?: Array<{ label: string; message: string }>;
} {
  const result: ReturnType<typeof extractDataParts> = {};

  if (!message.parts) return result;

  for (const part of message.parts) {
    // AI SDK uses `data-${string}` format for custom data parts
    // The part type will be like "data-ui", "data-sources", etc.
    const partType = part.type;
    
    if (partType === "data-ui" && "data" in part && Array.isArray(part.data)) {
      result.ui = part.data as UIElement[];
    } else if (partType === "data-sources" && "data" in part && Array.isArray(part.data)) {
      result.sources = part.data as Array<{ title: string; url?: string }>;
    } else if (partType === "data-quickReplies" && "data" in part && Array.isArray(part.data)) {
      result.quickReplies = part.data as Array<{ label: string; message: string }>;
    }
  }

  return result;
}

// =============================================================================
// Component: Quick Replies
// =============================================================================

interface QuickRepliesProps {
  options: Array<{ label: string; message: string }>;
  onSelect: (message: string) => void;
  disabled?: boolean;
}

function QuickReplies({ options, onSelect, disabled }: QuickRepliesProps) {
  if (!options || options.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2 mt-3">
      {options.map((opt, i) => (
        <button
          key={i}
          onClick={() => onSelect(opt.message)}
          disabled={disabled}
          className="rounded-full border bg-background px-3 py-1.5 text-xs font-medium hover:bg-muted transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

// =============================================================================
// Component: Sources
// =============================================================================

interface SourcesProps {
  items: Array<{ title: string; url?: string }>;
}

function Sources({ items }: SourcesProps) {
  if (!items || items.length === 0) return null;

  return (
    <div className="mt-3 pt-3 border-t border-border/50">
      <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium mb-1.5">
        Kilder
      </p>
      <div className="flex flex-wrap gap-1.5">
        {items.map((src, i) =>
          src.url ? (
            <a
              key={i}
              href={src.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-castro hover:underline"
            >
              <ExternalLinkIcon className="size-3" />
              {src.title}
            </a>
          ) : (
            <span key={i} className="text-xs text-muted-foreground">
              {src.title}
            </span>
          )
        )}
      </div>
    </div>
  );
}

// =============================================================================
// Component: Typing Indicator
// =============================================================================

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.5 px-1">
      <div className="flex gap-1">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="size-1.5 rounded-full bg-castro/60 animate-bounce"
            style={{
              animationDelay: `${i * 150}ms`,
              animationDuration: "0.8s",
            }}
          />
        ))}
      </div>
      <span className="text-xs text-muted-foreground">Tenker...</span>
    </div>
  );
}

// =============================================================================
// Main Component
// =============================================================================

export default function ChatPanel() {
  const [sessionId, setSessionId] = useState<string>("");
  const [mounted, setMounted] = useState(false);
  const [enableStructuredUI, setEnableStructuredUI] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    setSessionId(getOrCreateSessionId());
    setEnableStructuredUI(getStructuredUIPreference());
    setMounted(true);
  }, []);

  const transport = useMemo(() => {
    return new DefaultChatTransport({
      api: "/api/chat",
    });
  }, []);

  const { messages, status, sendMessage } = useChat({
    transport,
  });

  const isLoading = status === "submitted" || status === "streaming";

  // Handler for sending messages (used by both input and quick replies)
  const handleSendMessage = useCallback(
    (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || isLoading) return;

      sendMessage(
        { text: trimmed },
        {
          body: {
            sessionId,
            metadata: {
              pageUrl: typeof window !== "undefined" ? window.location.href : "",
              userType: "public_guest",
              locale: "no",
              enableStructuredUI,
            },
          },
        }
      );
    },
    [sendMessage, sessionId, isLoading, enableStructuredUI]
  );

  const onSubmit = useCallback(
    (message: { text: string }) => {
      handleSendMessage(message.text);
    },
    [handleSendMessage]
  );

  // Check if the last message is from user and we're waiting for response
  const showTypingIndicator = useMemo(() => {
    if (!isLoading || messages.length === 0) return false;
    const lastMessage = messages[messages.length - 1];
    return lastMessage?.role === "user";
  }, [isLoading, messages]);

  // Get quick replies from the last assistant message
  const lastAssistantQuickReplies = useMemo(() => {
    if (isLoading) return undefined;
    const lastAssistant = [...messages].reverse().find((m) => m.role === "assistant");
    if (!lastAssistant) return undefined;
    return extractDataParts(lastAssistant).quickReplies;
  }, [messages, isLoading]);

  if (!mounted) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader size={24} />
      </div>
    );
  }

  return (
    <div className="relative flex h-full flex-col bg-gallery/30">
      {/* Messages */}
      <Conversation className="relative flex-1">
        <ConversationContent>
          {messages.length === 0 ? (
            <ConversationEmptyState
              title="Hei! Hvordan kan vi hjelpe deg?"
              description="Still oss spørsmål om elbillading, installasjon, eller våre tjenester."
              icon={
                <div className="flex size-12 items-center justify-center rounded-2xl bg-castro/10 text-castro mb-2">
                  <MessageSquareIcon className="size-6" />
                </div>
              }
            />
          ) : (
            messages.map((message: UIMessage) => {
              const { ui, sources } = extractDataParts(message);
              const textParts = message.parts?.filter((p) => p.type === "text") ?? [];
              const hasText = textParts.some(
                (p) => p.type === "text" && p.text.trim().length > 0
              );

              return (
                <Message key={message.id} from={message.role}>
                  <MessageContent>
                    {/* Text content */}
                    {hasText &&
                      textParts.map((part, i) =>
                        part.type === "text" && part.text.trim() ? (
                          <MessageResponse key={i}>{part.text}</MessageResponse>
                        ) : null
                      )}

                    {/* Structured UI (if present and enabled) */}
                    {message.role === "assistant" && ui && ui.length > 0 && (
                      <div className="mt-2">
                        <ChatUIRenderer
                          ui={ui}
                          onSendMessage={handleSendMessage}
                        />
                      </div>
                    )}

                    {/* Sources */}
                    {message.role === "assistant" && sources && (
                      <Sources items={sources} />
                    )}
                  </MessageContent>
                </Message>
              );
            })
          )}

          {/* Typing indicator */}
          {showTypingIndicator && (
            <Message from="assistant">
              <MessageContent>
                <TypingIndicator />
              </MessageContent>
            </Message>
          )}
        </ConversationContent>
        <ConversationScrollButton />
      </Conversation>

      {/* Quick replies (shown after last assistant message) */}
      {lastAssistantQuickReplies && lastAssistantQuickReplies.length > 0 && (
        <div className="px-4 pb-2">
          <QuickReplies
            options={lastAssistantQuickReplies}
            onSelect={handleSendMessage}
            disabled={isLoading}
          />
        </div>
      )}

      {/* Input */}
      <div className="border-t p-4 bg-background">
        <PromptInput
          onSubmit={onSubmit}
          className="border rounded-xl shadow-sm overflow-hidden focus-within:ring-1 focus-within:ring-castro/20"
        >
          <PromptInputTextarea
            placeholder="Skriv din melding..."
            disabled={isLoading}
            className="border-none focus-visible:ring-0 min-h-[80px] bg-transparent"
          />
          <PromptInputFooter className="bg-muted/30 px-3 py-2 border-t flex items-center justify-between">
            <div className="text-[10px] uppercase tracking-wider font-semibold text-muted-foreground/70">
              Del ikke sensitiv personlig informasjon
            </div>
            <PromptInputSubmit
              status={status}
              disabled={isLoading}
              className="bg-castro hover:bg-castro/90 transition-colors"
            />
          </PromptInputFooter>
        </PromptInput>
      </div>
    </div>
  );
}
