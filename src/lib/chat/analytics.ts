import posthog from "posthog-js";

/**
 * Chat analytics events for PostHog
 *
 * Events are only captured if user has given consent
 * (handled by PostHog's opt-out mechanism)
 */

// Event names
export const CHAT_EVENTS = {
  // Widget events
  WIDGET_OPEN: "chat_widget_open",
  WIDGET_CLOSE: "chat_widget_close",
  MODE_SWITCH: "chat_mode_switch",

  // Chat events
  MESSAGE_SEND: "chat_message_send",
  RESPONSE_RECEIVED: "chat_response_received",
  UI_RENDER: "chat_ui_render",
  QUICK_REPLY_CLICK: "chat_quick_reply_click",
  ACTION_CLICK: "chat_action_click",

  // Voice events
  VOICE_START: "voice_call_start",
  VOICE_END: "voice_call_end",
  VOICE_ERROR: "voice_call_error",
  VOICE_HANDOFF: "voice_chat_handoff",

  // Error events
  ERROR: "chat_error",
};

// Helper to safely capture events
function capture(event: string, properties?: Record<string, unknown>) {
  try {
    // Only capture if PostHog is initialized and not opted out
    if (typeof window !== "undefined" && posthog.has_opted_in_capturing?.()) {
      posthog.capture(event, {
        ...properties,
        source: "chat_widget",
        timestamp: new Date().toISOString(),
      });
    }
  } catch {
    // Silently fail - analytics should never break the app
  }
}

// =============================================================================
// Widget events
// =============================================================================

export function trackWidgetOpen(mode: "chat" | "voice") {
  capture(CHAT_EVENTS.WIDGET_OPEN, { initial_mode: mode });
}

export function trackWidgetClose(mode: "chat" | "voice") {
  capture(CHAT_EVENTS.WIDGET_CLOSE, { last_mode: mode });
}

export function trackModeSwitch(from: "chat" | "voice", to: "chat" | "voice") {
  capture(CHAT_EVENTS.MODE_SWITCH, { from, to });
}

// =============================================================================
// Chat events
// =============================================================================

export function trackMessageSend(sessionId: string, messageLength: number) {
  capture(CHAT_EVENTS.MESSAGE_SEND, {
    session_id: sessionId,
    message_length: messageLength,
  });
}

export function trackResponseReceived(
  sessionId: string,
  hasUI: boolean,
  hasQuickReplies: boolean,
  hasSources: boolean
) {
  capture(CHAT_EVENTS.RESPONSE_RECEIVED, {
    session_id: sessionId,
    has_ui: hasUI,
    has_quick_replies: hasQuickReplies,
    has_sources: hasSources,
  });
}

export function trackUIRender(componentTypes: string[]) {
  capture(CHAT_EVENTS.UI_RENDER, {
    component_types: componentTypes,
    component_count: componentTypes.length,
  });
}

export function trackQuickReplyClick(label: string) {
  capture(CHAT_EVENTS.QUICK_REPLY_CLICK, { label });
}

export function trackActionClick(actionName: string) {
  capture(CHAT_EVENTS.ACTION_CLICK, { action_name: actionName });
}

// =============================================================================
// Voice events
// =============================================================================

export function trackVoiceStart(conversationId: string | null) {
  capture(CHAT_EVENTS.VOICE_START, { conversation_id: conversationId });
}

export function trackVoiceEnd(
  conversationId: string | null,
  durationSeconds: number,
  messageCount: number
) {
  capture(CHAT_EVENTS.VOICE_END, {
    conversation_id: conversationId,
    duration_seconds: durationSeconds,
    message_count: messageCount,
  });
}

export function trackVoiceError(error: string) {
  capture(CHAT_EVENTS.VOICE_ERROR, { error });
}

export function trackVoiceHandoff(conversationId: string | null) {
  capture(CHAT_EVENTS.VOICE_HANDOFF, { conversation_id: conversationId });
}

// =============================================================================
// Error events
// =============================================================================

export function trackError(
  context: "chat" | "voice" | "widget",
  error: string,
  details?: Record<string, unknown>
) {
  capture(CHAT_EVENTS.ERROR, {
    context,
    error,
    ...details,
  });
}
