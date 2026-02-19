"use client";

import { useMemo, useCallback } from "react";
import type { UIElement, ChatAction } from "./types";
import { createChatRegistry } from "./registry";
import { createActionHandler } from "./actions";

interface ChatUIRendererProps {
  /** The UI elements to render (simplified list format) */
  ui: UIElement[];
  /** Callback when user sends a follow-up message */
  onSendMessage?: (message: string) => void;
  /** Callback to switch to voice mode */
  onStartVoiceCall?: () => void;
  /** Callback to open contact form */
  onOpenContactForm?: (subject?: string) => void;
}

/**
 * Simplified renderer for chat UI elements
 *
 * This is a lighter-weight renderer that doesn't require the full
 * json-render UITree structure. It takes a flat array of elements
 * and renders them directly using our component registry.
 */
export function ChatUIRenderer({
  ui,
  onSendMessage,
  onStartVoiceCall,
  onOpenContactForm,
}: ChatUIRendererProps) {
  // Create action handler
  const handleAction = useMemo(
    () =>
      createActionHandler({
        onSendMessage,
        onStartVoiceCall,
        onOpenContactForm,
      }),
    [onSendMessage, onStartVoiceCall, onOpenContactForm]
  );

  // Create component registry with action callback
  const registry = useMemo(
    () => createChatRegistry(handleAction, onSendMessage),
    [handleAction, onSendMessage]
  );

  // Render a single element recursively
  const renderElement = useCallback(
    (element: UIElement, index: number): React.ReactNode => {
      const Component = registry[element.type];

      if (!Component) {
        console.warn("[ChatUIRenderer] Unknown component type:", element.type);
        return null;
      }

      // Render children recursively if present
      const children = element.children?.map((child, i) =>
        renderElement(child, i)
      );

      // Create the element prop expected by our registry components
      const elementProp = {
        type: element.type,
        props: element.props ?? {},
      };

      return (
        <Component
          key={`${element.type}-${index}`}
          element={elementProp}
        >
          {children}
        </Component>
      );
    },
    [registry]
  );

  if (!ui || ui.length === 0) {
    return null;
  }

  return (
    <div className="chat-ui-renderer space-y-2">
      {ui.map((element, index) => renderElement(element, index))}
    </div>
  );
}

export default ChatUIRenderer;
