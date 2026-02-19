"use client";

import { useState, lazy, Suspense, useEffect, useCallback, createContext, useContext, type ReactNode } from "react";
import { XIcon, MessageSquareIcon, PhoneIcon } from "lucide-react";
import Image from "next/image";
import { Loader } from "@/components/ai-elements/loader";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import {
  trackWidgetOpen,
  trackWidgetClose,
  trackModeSwitch,
} from "@/lib/chat/analytics";

// Lazy load mode components for better performance
const ChatPanel = lazy(() => import("@/components/chat/ChatPanel"));
const VoiceMode = lazy(() => import("./VoiceMode"));

type ContactMode = "chat" | "voice";

// Context for external control of the widget
interface ContactWidgetContextValue {
  isOpen: boolean;
  openChat: () => void;
  openVoice: () => void;
  closeWidget: () => void;
}

const ContactWidgetContext = createContext<ContactWidgetContextValue | null>(null);

export function useContactWidget() {
  const context = useContext(ContactWidgetContext);
  if (!context) {
    throw new Error("useContactWidget must be used within ContactWidgetProvider");
  }
  return context;
}

// Non-throwing version for conditional use
export function useContactWidgetSafe() {
  return useContext(ContactWidgetContext);
}

/**
 * Unified contact widget with Chat and Voice modes
 *
 * Features:
 * - Floating launcher button with prompt animation
 * - Tab-based mode switching (Chat | Ring)
 * - Lazy-loaded mode components
 * - Mobile-responsive (full screen on mobile, floating on desktop)
 * - External control via useContactWidget hook
 */
export default function ContactWidget() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<ContactMode>("chat");
  const [isMounted, setIsMounted] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [pendingMode, setPendingMode] = useState<ContactMode | null>(null);

  // Initialize mounted state to avoid hydration mismatch
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Show prompt after delay, only if widget hasn't been opened
  useEffect(() => {
    if (!isMounted || hasInteracted) return;

    const timer = setTimeout(() => {
      setShowPrompt(true);
    }, 4000);

    return () => clearTimeout(timer);
  }, [isMounted, hasInteracted]);

  // Auto-dismiss prompt after 8 seconds
  useEffect(() => {
    if (!showPrompt) return;

    const timer = setTimeout(() => {
      setShowPrompt(false);
    }, 8000);

    return () => clearTimeout(timer);
  }, [showPrompt]);

  // Hide prompt when widget is opened or button is hovered
  const handleOpen = useCallback(() => {
    setShowPrompt(false);
    setHasInteracted(true);
    setOpen(true);
    trackWidgetOpen(mode);
  }, [mode]);

  // Handle close
  const handleClose = useCallback(() => {
    setOpen(false);
    trackWidgetClose(mode);
  }, [mode]);

  // Handle mode switch with tracking
  const handleModeSwitch = useCallback(
    (newMode: ContactMode) => {
      if (newMode !== mode) {
        trackModeSwitch(mode, newMode);
        setMode(newMode);
      }
    },
    [mode]
  );

  // Handle ESC key to close
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (open && e.key === "Escape") {
        handleClose();
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [open, handleClose]);

  // Handle pending mode change when opening externally
  useEffect(() => {
    if (pendingMode && open) {
      setMode(pendingMode);
      setPendingMode(null);
    }
  }, [pendingMode, open]);

  // External control methods
  const openChat = useCallback(() => {
    setPendingMode("chat");
    setShowPrompt(false);
    setHasInteracted(true);
    setOpen(true);
    trackWidgetOpen("chat");
  }, []);

  const openVoice = useCallback(() => {
    setPendingMode("voice");
    setShowPrompt(false);
    setHasInteracted(true);
    setOpen(true);
    trackWidgetOpen("voice");
  }, []);

  const closeWidget = useCallback(() => {
    handleClose();
  }, [handleClose]);

  // Context value for external control
  const contextValue: ContactWidgetContextValue = {
    isOpen: open,
    openChat,
    openVoice,
    closeWidget,
  };

  if (!isMounted) return null;

  return (
    <ContactWidgetContext.Provider value={contextValue}>
      {/* Prompt tooltip */}
      <AnimatePresence>
        {showPrompt && !open && (
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.9 }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 25,
              duration: 0.4,
            }}
            className="fixed bottom-24 right-6 z-40 pointer-events-none"
            onMouseEnter={() => setShowPrompt(false)}
          >
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-xl border border-gray-200/50 px-4 py-3 backdrop-blur-sm">
                <p className="text-sm font-medium text-dark whitespace-nowrap flex items-center gap-2">
                  <span>Har du spørsmål?</span>
                  <span className="text-lg">💬</span>
                  <span className="text-lg">📞</span>
                </p>
              </div>
              {/* Arrow pointing to button */}
              <div className="absolute bottom-0 right-6 w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-white" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating launcher button */}
      <button
        onClick={handleOpen}
        onMouseEnter={() => setShowPrompt(false)}
        className={cn(
          "fixed bottom-6 right-6 z-50",
          "flex size-14 items-center justify-center rounded-2xl",
          "bg-castro text-white shadow-xl shadow-castro/30",
          "transition-all duration-300 hover:scale-110 hover:-translate-y-1 active:scale-95",
          "focus:outline-none focus:ring-4 focus:ring-castro/20",
          open && "pointer-events-none scale-0 opacity-0",
        )}
        aria-label="Åpne kontakt"
      >
        <Image
          src="/chatbot-logo.svg"
          alt="Volterra Logo"
          width={32}
          height={32}
          className="size-8 object-contain brightness-0 invert"
        />
      </button>

      {/* Contact Widget Panel */}
      <div
        className={cn(
          "fixed z-50 flex flex-col overflow-hidden bg-background shadow-2xl transition-all duration-300 ease-in-out",
          // Mobile: Full screen
          "inset-0 w-full h-full sm:inset-auto",
          // Desktop: Floating window
          "sm:bottom-24 sm:right-6 sm:w-[400px] sm:h-[600px] sm:max-h-[calc(100vh-8rem)] sm:rounded-2xl sm:border sm:border-border/50",
          // Open/Closed state
          open
            ? "opacity-100 translate-y-0 scale-100 pointer-events-auto visible"
            : "opacity-0 translate-y-4 scale-95 pointer-events-none invisible",
        )}
        aria-hidden={!open}
      >
        {/* Header */}
        <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          {/* Title row */}
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-castro shadow-sm shadow-castro/20">
                <Image
                  src="/chatbot-logo.svg"
                  alt="Volterra Logo"
                  width={24}
                  height={24}
                  className="size-6 object-contain brightness-0 invert"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-base leading-none">
                  Volterra Assistent
                </span>
                <span className="text-[10px] text-muted-foreground mt-1 flex items-center gap-1">
                  <span className="size-1.5 rounded-full bg-green-500 animate-pulse" />
                  Online
                </span>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="p-2 rounded-full hover:bg-muted transition-colors focus:outline-none focus:ring-2 focus:ring-castro/20 text-muted-foreground hover:text-foreground"
              aria-label="Lukk"
            >
              <XIcon className="size-5" />
            </button>
          </div>

          {/* Mode tabs */}
          <div className="flex border-t">
            <button
              onClick={() => handleModeSwitch("chat")}
              className={cn(
                "flex-1 py-2.5 text-sm font-medium flex items-center justify-center gap-2 transition-colors",
                mode === "chat"
                  ? "border-b-2 border-castro text-castro bg-castro/5"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50",
              )}
            >
              <MessageSquareIcon className="size-4" />
              Chat
            </button>
            <button
              onClick={() => handleModeSwitch("voice")}
              className={cn(
                "flex-1 py-2.5 text-sm font-medium flex items-center justify-center gap-2 transition-colors",
                mode === "voice"
                  ? "border-b-2 border-castro text-castro bg-castro/5"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50",
              )}
            >
              <PhoneIcon className="size-4" />
              Ring
            </button>
          </div>
        </div>

        {/* Content area */}
        <div className="flex-1 overflow-hidden relative">
          <Suspense
            fallback={
              <div className="flex h-full items-center justify-center">
                <Loader size={24} />
              </div>
            }
          >
            {mode === "chat" ? (
              <ChatPanel />
            ) : (
              <VoiceMode onSwitchToChat={() => handleModeSwitch("chat")} />
            )}
          </Suspense>
        </div>
      </div>
    </ContactWidgetContext.Provider>
  );
}

/**
 * Provider-only wrapper for pages that need chat context but render their own trigger
 */
export function ContactWidgetProvider({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <ContactWidget />
    </>
  );
}
