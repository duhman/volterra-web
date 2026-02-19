"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "framer-motion";

interface LinkBlockProps {
  href: string;
  title: string;
  description?: string;
  theme?: "sea" | "alabaster" | "tusk" | "castro" | "daintree";
}

const themeConfig = {
  sea: {
    bg: "bg-sea",
    text: "text-light",
    textMuted: "text-light/80",
    iconBg: "bg-light/10 group-hover:bg-light/20",
    border: "",
  },
  castro: {
    bg: "bg-castro",
    text: "text-light",
    textMuted: "text-light/80",
    iconBg: "bg-light/10 group-hover:bg-light/20",
    border: "",
  },
  daintree: {
    bg: "bg-dark",
    text: "text-light",
    textMuted: "text-light/80",
    iconBg: "bg-light/10 group-hover:bg-light/20",
    border: "",
  },
  alabaster: {
    bg: "bg-light",
    text: "text-dark",
    textMuted: "text-dark/70",
    iconBg: "bg-dark/5 group-hover:bg-sea group-hover:text-light",
    border: "border border-snow hover:border-coast/30",
  },
  tusk: {
    bg: "bg-tusk",
    text: "text-dark",
    textMuted: "text-dark/70",
    iconBg: "bg-dark/5 group-hover:bg-sea group-hover:text-light",
    border: "",
  },
};

export function LinkBlock({
  href,
  title,
  description,
  theme = "sea",
}: LinkBlockProps) {
  const config = themeConfig[theme];
  const prefersReducedMotion = useReducedMotion();

  const isExternal = href.startsWith("http");

  const content = (
    <>
      <div className="min-w-0 flex-1">
        <strong
          className={cn(
            "block text-lg lg:text-xl font-bold mb-1.5 group-hover:underline decoration-2 underline-offset-4",
            config.text
          )}
        >
          {title}
        </strong>
        {description && (
          <p className={cn("text-base leading-relaxed", config.textMuted)}>
            {description}
          </p>
        )}
      </div>
      <div
        className={cn(
          "flex-shrink-0 ml-4 p-2.5 rounded-full transition-all",
          prefersReducedMotion ? "" : "duration-200",
          config.iconBg,
          config.text
        )}
      >
        <ArrowRight
          size={18}
          className={cn(
            "transition-transform",
            prefersReducedMotion ? "" : "duration-200 group-hover:translate-x-0.5"
          )}
          aria-hidden="true"
        />
      </div>
    </>
  );

  const className = cn(
    "group flex items-center justify-between p-5 lg:p-6 rounded-xl transition-all min-tap-target focus-ring",
    prefersReducedMotion ? "" : "duration-200 hover:-translate-y-0.5 hover:shadow-lg",
    config.bg,
    config.border
  );

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}
