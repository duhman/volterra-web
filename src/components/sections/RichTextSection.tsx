"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useReducedMotion } from "framer-motion";

interface Button {
  text: string;
  href: string;
  variant?: "primary" | "secondary";
}

interface RichTextSectionProps {
  children: React.ReactNode;
  theme?: "alabaster" | "castro" | "sea" | "tusk";
  buttons?: Button[];
}

const themeConfig = {
  alabaster: {
    bg: "bg-light",
    text: "text-dark",
    btnPrimary: "bg-sea text-light hover:bg-sea/90",
    btnSecondary: "bg-transparent text-dark border-2 border-daintree/20 hover:border-daintree/40 hover:bg-dark/5",
  },
  castro: {
    bg: "bg-castro",
    text: "text-light",
    btnPrimary: "bg-light text-dark hover:bg-light/90",
    btnSecondary: "bg-transparent text-light border-2 border-alabaster/30 hover:border-alabaster/50 hover:bg-light/5",
  },
  sea: {
    bg: "bg-sea",
    text: "text-light",
    btnPrimary: "bg-light text-dark hover:bg-light/90",
    btnSecondary: "bg-transparent text-light border-2 border-alabaster/30 hover:border-alabaster/50 hover:bg-light/5",
  },
  tusk: {
    bg: "bg-tusk",
    text: "text-dark",
    btnPrimary: "bg-sea text-light hover:bg-sea/90",
    btnSecondary: "bg-transparent text-dark border-2 border-daintree/20 hover:border-daintree/40 hover:bg-dark/5",
  },
};

export function RichTextSection({
  children,
  theme = "alabaster",
  buttons = [],
}: RichTextSectionProps) {
  const config = themeConfig[theme];
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className={cn("section-padding", config.bg, config.text)}>
      <div className="container-marketing">
        <div className="prose-marketing prose prose-lg lg:prose-xl max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-p:leading-relaxed prose-img:rounded-2xl prose-img:shadow-xl">
          {children}
        </div>
        {buttons.length > 0 && (
          <div className="flex flex-wrap gap-4 mt-10 lg:mt-12">
            {buttons.map((button, index) => (
              <Link
                key={index}
                href={button.href}
                className={cn(
                  "group inline-flex items-center justify-center gap-2 px-6 py-3.5 lg:px-8 lg:py-4 rounded-xl font-semibold text-base lg:text-lg transition-all min-tap-target focus-ring",
                  prefersReducedMotion ? "" : "hover:-translate-y-0.5",
                  button.variant === "secondary"
                    ? config.btnSecondary
                    : config.btnPrimary
                )}
              >
                {button.text}
                <ArrowRight
                  size={18}
                  className={cn(
                    "transition-transform",
                    prefersReducedMotion ? "" : "group-hover:translate-x-0.5"
                  )}
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
