"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useInView } from "@/hooks/use-in-view";
import { useReducedMotion } from "framer-motion";

interface Stat {
  value: string;
  label: string;
}

interface NumberBlockProps {
  stats: Stat[];
  theme?: "castro" | "sea" | "redwood" | "alabaster";
}

const themeConfig = {
  castro: {
    bg: "bg-castro",
    text: "text-light",
    cardBg: "bg-light/10 backdrop-blur-sm border-alabaster/10",
    cardBgHover: "hover:bg-light/15",
    accentBar: "bg-light/50",
    blob: "bg-light/5",
  },
  sea: {
    bg: "bg-sea",
    text: "text-light",
    cardBg: "bg-light/10 backdrop-blur-sm border-alabaster/10",
    cardBgHover: "hover:bg-light/15",
    accentBar: "bg-light/50",
    blob: "bg-light/5",
  },
  redwood: {
    bg: "bg-redwood",
    text: "text-light",
    cardBg: "bg-light/10 backdrop-blur-sm border-alabaster/10",
    cardBgHover: "hover:bg-light/15",
    accentBar: "bg-light/50",
    blob: "bg-light/5",
  },
  alabaster: {
    bg: "bg-light",
    text: "text-dark",
    cardBg: "bg-light shadow-card border-snow",
    cardBgHover: "hover:shadow-card-hover",
    accentBar: "bg-sea",
    blob: "bg-sea/5",
  },
};

function AnimatedNumber({
  value,
  delay = 0,
}: {
  value: string;
  delay?: number;
}) {
  const [displayValue, setDisplayValue] = useState("0");
  const [ref, isVisible] = useInView<HTMLSpanElement>({ threshold: 0.5 });
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isVisible) return;

    // If reduced motion, just show the final value
    if (prefersReducedMotion) {
      setDisplayValue(value);
      return;
    }

    const numericValue = parseInt(
      value.replace(/\s/g, "").replace(/[^\d]/g, "")
    );
    if (isNaN(numericValue)) {
      setDisplayValue(value);
      return;
    }

    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;
    let currentStep = 0;

    let interval: ReturnType<typeof setInterval> | undefined;
    const timer = setTimeout(() => {
      interval = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.floor(numericValue * easeOut);

        setDisplayValue(
          currentValue.toLocaleString("no-NO").replace(/,/g, " ")
        );

        if (currentStep >= steps) {
          setDisplayValue(value);
          if (interval) clearInterval(interval);
        }
      }, stepDuration);
    }, delay);

    return () => {
      clearTimeout(timer);
      if (interval) clearInterval(interval);
    };
  }, [isVisible, value, delay, prefersReducedMotion]);

  return <span ref={ref}>{displayValue}</span>;
}

export function NumberBlock({ stats, theme = "castro" }: NumberBlockProps) {
  const config = themeConfig[theme];
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      className={cn("section-padding relative overflow-hidden", config.bg, config.text)}
    >
      {/* Background decoration */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        <div
          className={cn(
            "absolute -left-16 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full blur-[80px]",
            config.blob
          )}
        />
        <div
          className={cn(
            "absolute -right-16 bottom-0 w-80 h-80 rounded-full blur-[80px]",
            config.blob
          )}
        />
      </div>

      <div className="container-marketing relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={cn(
                "relative group p-8 lg:p-10 rounded-2xl border transition-all",
                prefersReducedMotion ? "" : "duration-300 hover:-translate-y-1",
                config.cardBg,
                config.cardBgHover
              )}
            >
              <div className="flex flex-col items-center text-center">
                <strong
                  className={cn(
                    "block text-5xl sm:text-6xl lg:text-7xl font-bold mb-4 tracking-tight whitespace-nowrap",
                    theme === "alabaster" ? "text-gradient" : ""
                  )}
                >
                  <AnimatedNumber
                    value={stat.value}
                    delay={prefersReducedMotion ? 0 : index * 150}
                  />
                </strong>
                <div
                  className={cn(
                    "h-1 w-12 rounded-full mb-4 transition-all",
                    prefersReducedMotion ? "" : "duration-300 group-hover:w-20",
                    config.accentBar
                  )}
                  aria-hidden="true"
                />
                <p
                  className={cn(
                    "text-lg lg:text-xl font-medium tracking-wide",
                    theme === "alabaster" ? "text-dark/80" : "text-light/90"
                  )}
                >
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
