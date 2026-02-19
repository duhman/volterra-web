import type { ChatAction } from "./types";
import { toast } from "sonner";

/**
 * Action handlers for json-render chat components
 *
 * These handle the "what happens when user clicks a button" logic.
 * Actions are declared by the AI, executed here.
 */
export function createActionHandler(options: {
  onSendMessage?: (message: string) => void;
  onStartVoiceCall?: () => void;
  onOpenContactForm?: (subject?: string) => void;
}) {
  const { onSendMessage, onStartVoiceCall, onOpenContactForm } = options;

  return function handleAction(action: ChatAction) {
    switch (action.name) {
      case "open_link": {
        const { url, target = "_blank" } = action.params;
        // Validate URL before opening
        try {
          const parsed = new URL(url);
          // Only allow http/https
          if (parsed.protocol === "http:" || parsed.protocol === "https:") {
            window.open(url, target);
          } else {
            console.warn("[Action] Blocked non-http URL:", url);
          }
        } catch {
          console.warn("[Action] Invalid URL:", url);
        }
        break;
      }

      case "contact_form": {
        const { subject } = action.params;
        if (onOpenContactForm) {
          onOpenContactForm(subject);
        } else {
          // Fallback: navigate to contact page
          window.location.href = `/no/kontaktskjema${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
        }
        break;
      }

      case "start_voice_call": {
        if (onStartVoiceCall) {
          onStartVoiceCall();
        } else {
          console.warn("[Action] No voice call handler provided");
        }
        break;
      }

      case "copy_text": {
        const { text } = action.params;
        navigator.clipboard.writeText(text).then(
          () => {
            toast.success("Kopiert til utklippstavle");
          },
          () => {
            toast.error("Kunne ikke kopiere");
          }
        );
        break;
      }

      case "send_message": {
        const { message } = action.params;
        if (onSendMessage) {
          onSendMessage(message);
        } else {
          console.warn("[Action] No send message handler provided");
        }
        break;
      }

      default: {
        console.warn("[Action] Unknown action:", action);
      }
    }
  };
}
