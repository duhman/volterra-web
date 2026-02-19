"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import { useInView } from "@/hooks/use-in-view";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { useReducedMotion } from "framer-motion";

interface MediaAndTextRow {
  title: string;
  text: string;
  image: string;
  imageAlt: string;
  buttonText?: string;
  buttonHref?: string;
  imagePosition?: "left" | "right";
}

interface MediaAndTextLadderProps {
  rows: MediaAndTextRow[];
  theme?: "alabaster" | "sea" | "tusk" | "castro" | "daintree";
}

const themeConfig = {
  alabaster: {
    bg: "bg-light",
    text: "text-dark",
    textMuted: "text-dark/75",
    btn: "bg-sea text-light hover:bg-sea/90",
  },
  sea: {
    bg: "bg-sea",
    text: "text-light",
    textMuted: "text-light/80",
    btn: "bg-light text-sea hover:bg-light/90",
  },
  castro: {
    bg: "bg-castro",
    text: "text-light",
    textMuted: "text-light/80",
    btn: "bg-light text-castro hover:bg-light/90",
  },
  daintree: {
    bg: "bg-dark",
    text: "text-light",
    textMuted: "text-light/80",
    btn: "bg-light text-dark hover:bg-light/90",
  },
  tusk: {
    bg: "bg-tusk",
    text: "text-dark",
    textMuted: "text-dark/75",
    btn: "bg-sea text-light hover:bg-sea/90",
  },
};

function LadderRow({
  row,
  index,
  config,
}: {
  row: MediaAndTextRow;
  index: number;
  config: (typeof themeConfig)[keyof typeof themeConfig];
}) {
  const [ref, isVisible] = useInView({ threshold: 0.2 });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const imageOnLeft =
    row.imagePosition === "left" || (index % 2 === 0 && !row.imagePosition);

  // Get higher resolution image URL for Sanity CDN
  const getHighResImage = (url: string) => {
    if (url.includes("cdn.sanity.io")) {
      const urlObj = new URL(url);
      urlObj.searchParams.set("w", "1920");
      urlObj.searchParams.set("q", "100");
      urlObj.searchParams.set("fit", "max");
      urlObj.searchParams.set("auto", "format");
      return urlObj.toString();
    }
    return url;
  };

  const highResImage = getHighResImage(row.image);

  return (
    <div
      ref={ref}
      className={cn(
        "flex flex-col gap-10 lg:gap-16 items-center transition-all",
        prefersReducedMotion ? "" : "duration-700",
        imageOnLeft ? "lg:flex-row" : "lg:flex-row-reverse",
        isVisible || prefersReducedMotion
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-12"
      )}
    >
      <div className="w-full lg:w-1/2 group">
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogTrigger asChild>
            <button
              className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl transition-all w-full focus-ring hover:shadow-2xl"
              aria-label={`Vis større bilde: ${row.imageAlt}`}
            >
              <Image
                src={row.image}
                alt={row.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className={cn(
                  "object-cover transition-transform",
                  prefersReducedMotion ? "" : "duration-500 group-hover:scale-105"
                )}
              />
              <div
                className={cn(
                  "absolute inset-0 bg-black/5 transition-colors",
                  prefersReducedMotion ? "" : "duration-300 group-hover:bg-transparent"
                )}
              />
            </button>
          </DialogTrigger>
          <DialogContent className="max-w-7xl w-[calc(100%-4rem)] p-0 bg-black/95 border-none overflow-hidden">
            <div className="flex items-center justify-center min-h-[60vh] max-h-[90vh] p-8">
              <Image
                src={highResImage}
                alt={row.imageAlt}
                width={1920}
                height={1080}
                className="max-w-full max-h-[80vh] w-auto h-auto object-contain"
                quality={100}
                priority
                unoptimized={!highResImage.includes("cdn.sanity.io")}
              />
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="w-full lg:w-1/2 lg:px-6">
        <h3
          className={cn(
            "mb-5 text-3xl lg:text-4xl xl:text-5xl font-bold tracking-tight leading-tight",
            config.text
          )}
        >
          {row.title}
        </h3>
        <p
          className={cn(
            "mb-6 text-lg lg:text-xl leading-relaxed max-w-lg",
            config.textMuted
          )}
        >
          {row.text}
        </p>
        {row.buttonText && row.buttonHref && (
          <Link
            href={row.buttonHref}
            className={cn(
              "group inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all min-tap-target focus-ring",
              prefersReducedMotion ? "" : "hover:-translate-y-0.5 hover:shadow-lg",
              config.btn
            )}
          >
            {row.buttonText}
            <ArrowRight
              size={18}
              className={cn(
                "transition-transform",
                prefersReducedMotion ? "" : "group-hover:translate-x-0.5"
              )}
              aria-hidden="true"
            />
          </Link>
        )}
      </div>
    </div>
  );
}

export function MediaAndTextLadder({
  rows,
  theme = "alabaster",
}: MediaAndTextLadderProps) {
  const config = themeConfig[theme];

  return (
    <section className={cn("section-padding overflow-hidden", config.bg)}>
      <div className="container-marketing">
        <div className="space-y-20 lg:space-y-28">
          {rows.map((row, index) => (
            <LadderRow key={index} row={row} index={index} config={config} />
          ))}
        </div>
      </div>
    </section>
  );
}
