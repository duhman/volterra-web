"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  title: string;
  text?: string;
  image?: string;
  imageAlt?: string;
  theme?: "froly" | "sea" | "castro" | "alabaster" | "tusk" | "daintree";
  compact?: boolean;
}

const themeConfig = {
  froly: {
    bg: "bg-highlight",
    text: "text-light",
    textMuted: "text-light/85",
    blob: "bg-light/10",
  },
  sea: {
    bg: "bg-sea",
    text: "text-light",
    textMuted: "text-light/85",
    blob: "bg-light/10",
  },
  castro: {
    bg: "bg-castro",
    text: "text-light",
    textMuted: "text-light/85",
    blob: "bg-light/10",
  },
  daintree: {
    bg: "bg-dark",
    text: "text-light",
    textMuted: "text-light/85",
    blob: "bg-light/10",
  },
  alabaster: {
    bg: "bg-light",
    text: "text-dark",
    textMuted: "text-dark/75",
    blob: "bg-sea/10",
  },
  tusk: {
    bg: "bg-tusk",
    text: "text-dark",
    textMuted: "text-dark/75",
    blob: "bg-sea/10",
  },
};

export function PageHero({
  title,
  text,
  image,
  imageAlt = "",
  theme = "alabaster",
  compact = false,
}: PageHeroProps) {
  const config = themeConfig[theme];

  return (
    <section
      className={cn(
        "relative overflow-hidden flex items-center",
        compact ? "py-16 lg:py-24" : "py-24 lg:py-32",
        config.bg
      )}
    >
      {/* Background Image & Gradient */}
      {image && (
        <>
          <div className="absolute inset-0 z-0 opacity-20">
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="100vw"
              quality={75}
              className="object-cover"
              priority
            />
          </div>
          <div className="absolute inset-0 z-[1] bg-gradient-to-t from-black/10 to-transparent" />
        </>
      )}

      {/* Decorative Blur */}
      <div
        className={cn(
          "absolute -top-20 -right-20 w-96 h-96 rounded-full blur-[100px] pointer-events-none",
          config.blob
        )}
        aria-hidden="true"
      />

      <div className="container-marketing relative z-10">
        <div className="max-w-3xl">
          <h1
            className={cn(
              "mb-5 lg:mb-6 text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.1]",
              config.text
            )}
          >
            {title}
          </h1>
          {text && (
            <p
              className={cn(
                "text-xl lg:text-2xl xl:text-3xl leading-relaxed font-medium",
                config.textMuted
              )}
            >
              {text}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
