"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import { useReducedMotion } from "framer-motion";

interface SalesRepCardProps {
  image?: string;
  imageAlt?: string;
  title: string;
  description: string;
  buttonText: string;
  buttonHref: string;
  theme?: "tusk" | "alabaster" | "sea" | "castro";
}

const themeConfig = {
  tusk: {
    bg: "bg-tusk",
    text: "text-dark",
    btn: "bg-sea text-light hover:bg-sea/90",
    blob: "bg-sea/10",
  },
  alabaster: {
    bg: "bg-light",
    text: "text-dark",
    btn: "bg-sea text-light hover:bg-sea/90",
    blob: "bg-sea/10",
  },
  sea: {
    bg: "bg-sea",
    text: "text-light",
    btn: "bg-light text-dark hover:bg-light/90",
    blob: "bg-light/15",
  },
  castro: {
    bg: "bg-castro",
    text: "text-light",
    btn: "bg-light text-dark hover:bg-light/90",
    blob: "bg-light/15",
  },
};

export function SalesRepCard({
  image,
  imageAlt = "",
  title,
  description,
  buttonText,
  buttonHref,
  theme = "tusk",
}: SalesRepCardProps) {
  const config = themeConfig[theme];
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="section-padding bg-light">
      <div className="container-marketing">
        <div
          className={cn(
            "rounded-2xl lg:rounded-3xl overflow-hidden shadow-xl transition-all",
            prefersReducedMotion ? "" : "duration-300 hover:shadow-2xl hover:-translate-y-0.5",
            image ? "flex flex-col lg:flex-row" : "",
            config.bg,
            config.text
          )}
        >
          {image && (
            <div className="relative w-full lg:w-2/5 aspect-[4/3] lg:aspect-auto lg:min-h-[400px]">
              <Image
                src={image}
                alt={imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              {/* Overlay gradient */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-50"
                aria-hidden="true"
              />
            </div>
          )}
          <div
            className={cn(
              "flex-1 p-8 lg:p-12 xl:p-16 flex flex-col justify-center relative overflow-hidden",
              !image && "text-center items-center"
            )}
          >
            {/* Decorative background element */}
            <div
              className={cn(
                "absolute top-0 right-0 w-48 lg:w-64 h-48 lg:h-64 rounded-full blur-[80px] pointer-events-none",
                config.blob
              )}
              aria-hidden="true"
            />

            <h3 className="mb-5 lg:mb-6 text-3xl lg:text-4xl xl:text-5xl font-bold tracking-tight relative z-10">
              {title}
            </h3>
            <p className={cn(
              "mb-6 lg:mb-8 text-lg lg:text-xl leading-relaxed max-w-lg relative z-10",
              theme === "castro" || theme === "sea" 
                ? "text-light/95" 
                : "text-dark/85"
            )}>
              {description}
            </p>

            <Link
              href={buttonHref}
              className={cn(
                "group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 lg:px-8 lg:py-4 rounded-xl font-semibold text-base lg:text-lg transition-all shadow-lg relative z-10 w-fit min-tap-target focus-ring",
                prefersReducedMotion ? "" : "hover:-translate-y-0.5",
                config.btn
              )}
            >
              {buttonText}
              <ArrowRight
                size={18}
                className={cn(
                  "transition-transform",
                  prefersReducedMotion ? "" : "group-hover:translate-x-0.5"
                )}
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
