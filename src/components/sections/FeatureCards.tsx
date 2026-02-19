"use client";

import Link from "next/link";
import { ExternalLink, Brain, Bot, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface FeatureCard {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  challenge: string;
  solution: string;
  techStack: string[];
  whoUsesIt: string[];
  demoUrl: string;
}

interface FeatureCardsProps {
  cards: FeatureCard[];
  className?: string;
}

export function FeatureCards({ cards, className }: FeatureCardsProps) {
  return (
    <div className={cn("grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch", className)}>
      {cards.map((card, index) => (
        <FeatureCard key={index} card={card} />
      ))}
    </div>
  );
}

function FeatureCard({ card }: { card: FeatureCard }) {
  return (
    <div className="flex flex-col h-full bg-white rounded-2xl border border-gallery/30 shadow-sm p-6 min-h-0">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center text-woodland">
            {card.icon}
          </div>
          <h3 className="text-xl font-bold text-dark">{card.title}</h3>
        </div>
        <p className="text-sm text-muted">{card.subtitle}</p>
      </div>

      {/* Content - flex-1 to push button to bottom */}
      <div className="flex-1 flex flex-col">
        {/* THE CHALLENGE */}
        <div className="mb-6">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-dark/60 mb-2">
            THE CHALLENGE
          </h4>
          <p className="text-sm text-dark/80 leading-relaxed">{card.challenge}</p>
        </div>

        {/* OUR SOLUTION */}
        <div className="mb-6">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-dark/60 mb-2">
            OUR SOLUTION
          </h4>
          <p className="text-sm text-dark/80 leading-relaxed">{card.solution}</p>
        </div>

        {/* TECH STACK */}
        <div className="mb-6">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-dark/60 mb-2">
            TECH STACK
          </h4>
          <div className="flex flex-wrap gap-2">
            {card.techStack.map((tech, i) => (
              <span
                key={i}
                className="px-2.5 py-1 text-xs font-medium bg-sea/10 text-sea rounded-md"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* WHO USES IT */}
        <div className="mb-6">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-dark/60 mb-2">
            WHO USES IT
          </h4>
          <div className="flex flex-wrap gap-2">
            {card.whoUsesIt.map((user, i) => (
              <span
                key={i}
                className="px-2.5 py-1 text-xs font-medium bg-accent/20 text-woodland rounded-md"
              >
                {user}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Button - mt-auto to anchor at bottom */}
      <div className="mt-auto pt-4 border-t border-gallery/30">
        <Link
          href={card.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-accent text-dark rounded-lg font-semibold text-sm hover:bg-accent/90 transition-colors"
        >
          View Demo
          <ExternalLink className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
