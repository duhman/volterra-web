"use client";

import { useState, lazy, Suspense, useEffect } from "react";
import { XIcon, MinusIcon } from "lucide-react";
import Image from "next/image";
import { Loader } from "@/components/ai-elements/loader";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { useChatContextSafe } from "./ChatContext";

// Lazy load ChatPanel for better performance
const ChatPanel = lazy(() => import("./ChatPanel"));

export default function ChatWidget() {
  // Use context if available, otherwise fall back to local state
  const chatContext = useChatContextSafe();
  const [localOpen, setLocalOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  // Use context state if available, otherwise use local state
  const open = chatContext?.isOpen ?? localOpen;
  const setOpen = chatContext ? 
    (value: boolean) => value ? chatContext.openChat() : chatContext.closeChat() 
    : setLocalOpen;

  // Initialize mounted state to avoid hydration mismatch
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Show prompt after delay, only if chat hasn't been opened
  useEffect(() => {
    if (!isMounted || hasInteracted) return;

    const timer = setTimeout(() => {
      setShowPrompt(true);
    }, 4000); // Show after 4 seconds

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

  // Hide prompt when chat is opened or button is hovered
  const handleChatInteraction = () => {
    setShowPrompt(false);
    setHasInteracted(true);
    setOpen(true);
  };

  // Handle ESC key to close
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (open && e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [open, setOpen]);

  if (!isMounted) return null;

  return (
    <>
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
              duration: 0.4 
            }}
            className="fixed bottom-24 right-6 z-40 pointer-events-none"
            onMouseEnter={() => setShowPrompt(false)}
          >
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-xl border border-gray-200/50 px-4 py-3 backdrop-blur-sm">
                <p className="text-sm font-medium text-dark whitespace-nowrap flex items-center gap-2">
                  <span>Do you have any questions?</span>
                  <span className="text-lg">😊</span>
                  <span 
                    className="text-lg inline-block origin-[70%_70%]" 
                    style={{ animation: 'wave 2s ease-in-out infinite' }}
                  >
                    👋
                  </span>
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
        onClick={handleChatInteraction}
        onMouseEnter={() => setShowPrompt(false)}
        className={cn(
          "fixed bottom-6 right-6 z-50",
          "flex size-14 items-center justify-center rounded-2xl",
          "bg-castro text-white shadow-xl shadow-castro/30",
          "transition-all duration-300 hover:scale-110 hover:-translate-y-1 active:scale-95",
          "focus:outline-none focus:ring-4 focus:ring-castro/20",
          open && "pointer-events-none scale-0 opacity-0"
        )}
        aria-label="Åpne chat"
      >
        <Image
          src="/chatbot-logo.svg"
          alt="Volterra Logo"
          width={32}
          height={32}
          className="size-8 object-contain brightness-0 invert"
        />
      </button>

      {/* Custom Chat Window */}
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
            : "opacity-0 translate-y-4 scale-95 pointer-events-none invisible"
        )}
        aria-hidden={!open}
      >
        {/* Custom header */}
        <div className="flex items-center justify-between border-b p-4 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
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
              <span className="font-bold text-base leading-none">Volterra Assistent</span>
              <span className="text-[10px] text-muted-foreground mt-1 flex items-center gap-1">
                <span className="size-1.5 rounded-full bg-green-500 animate-pulse" />
                Online
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1">
             {/* Minimize/Close Actions */}
            <button
              onClick={() => setOpen(false)}
              className="p-2 rounded-full hover:bg-muted transition-colors focus:outline-none focus:ring-2 focus:ring-castro/20 text-muted-foreground hover:text-foreground"
              aria-label="Lukk chat"
            >
              <XIcon className="size-5" />
            </button>
          </div>
        </div>

        {/* Chat content */}
        <div className="flex-1 overflow-hidden relative">
          <Suspense
            fallback={
              <div className="flex h-full items-center justify-center">
                <Loader size={24} />
              </div>
            }
          >
            {/* We keep ChatPanel mounted to preserve state */}
            <ChatPanel />
          </Suspense>
        </div>
      </div>
    </>
  );
}
