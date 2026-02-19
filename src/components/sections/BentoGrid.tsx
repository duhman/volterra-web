"use client";

import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";

interface BentoItem {
  title: string;
  description: string;
  icon?: React.ReactNode;
  image?: string;
  className?: string;
  href?: string;
  theme?: "dark" | "light" | "accent";
  colSpan?: 1 | 2;
  rowSpan?: 1 | 2;
}

interface BentoGridProps {
  items: BentoItem[];
  title?: string;
  description?: string;
}

export function BentoGrid({ items, title, description }: BentoGridProps) {
  return (
    <section className="section-padding bg-light">
      <div className="container-marketing">
        {(title || description) && (
          <div className="mb-12 lg:mb-16 max-w-2xl">
            {title && (
              <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold mb-5 tracking-tight text-dark">
                {title}
              </h2>
            )}
            {description && (
              <p className="text-xl lg:text-2xl text-dark/70 leading-relaxed">
                {description}
              </p>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 lg:gap-5 auto-rows-[260px] lg:auto-rows-[280px]">
          {items.map((item, i) => (
            <BentoCard key={i} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

function BentoCard({ item }: { item: BentoItem }) {
  const isDark = item.theme === "dark";
  const isAccent = item.theme === "accent";
  const prefersReducedMotion = useReducedMotion();

  const colSpanClass = item.colSpan === 2 ? "md:col-span-2" : "md:col-span-1";
  const rowSpanClass = item.rowSpan === 2 ? "md:row-span-2" : "md:row-span-1";

  const content = (
    <div
      className={cn(
        "group relative h-full w-full overflow-hidden rounded-2xl lg:rounded-3xl p-6 lg:p-8 transition-all flex flex-col justify-between focus-ring",
        prefersReducedMotion ? "" : "duration-300 hover:shadow-xl hover:-translate-y-0.5",
        isDark
          ? "bg-dark text-light"
          : isAccent
          ? "bg-sea text-light"
          : "bg-light text-dark border border-snow shadow-card hover:shadow-card-hover"
      )}
    >
      {/* Content */}
      <div className="relative z-10 flex flex-col h-full justify-between min-w-0">
        <div className="flex-1 flex flex-col min-h-0">
          {item.icon && (
            <div
              className={cn(
                "w-11 h-11 lg:w-12 lg:h-12 rounded-xl flex items-center justify-center mb-3 lg:mb-4 flex-shrink-0 transition-transform",
                prefersReducedMotion ? "" : "duration-300 group-hover:scale-105",
                isDark || isAccent
                  ? "bg-light/15 text-light"
                  : "bg-sea/10 text-sea"
              )}
            >
              {item.icon}
            </div>
          )}

          <h3
            className={cn(
              "text-lg lg:text-xl xl:text-2xl font-bold mb-2 lg:mb-3 leading-tight line-clamp-2",
              isDark || isAccent ? "text-light" : "text-dark"
            )}
          >
            {item.title}
          </h3>
        </div>

        <div className="flex flex-col min-w-0 flex-shrink-0">
          <p
            className={cn(
              "text-sm lg:text-base leading-relaxed mb-2 lg:mb-3 line-clamp-3",
              isDark || isAccent ? "text-light/80" : "text-dark/70"
            )}
          >
            {item.description}
          </p>

          {item.href && (
            <div
              className={cn(
                "flex items-center gap-2 font-semibold text-sm lg:text-base transition-all flex-shrink-0",
                prefersReducedMotion
                  ? "opacity-100"
                  : "opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 duration-200",
                isDark || isAccent ? "text-light" : "text-sea"
              )}
            >
              Les mer
              <ArrowRight size={16} aria-hidden="true" />
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const wrapperClasses = cn(
    "block h-full w-full",
    item.colSpan !== undefined
      ? colSpanClass
      : item.className?.includes("col-span")
      ? ""
      : "md:col-span-1",
    item.rowSpan !== undefined
      ? rowSpanClass
      : item.className?.includes("row-span")
      ? ""
      : "md:row-span-1",
    item.className
  );

  if (item.href) {
    return (
      <Link href={item.href} className={wrapperClasses}>
        {content}
      </Link>
    );
  }

  return <div className={wrapperClasses}>{content}</div>;
}
