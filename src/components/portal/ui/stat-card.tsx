"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Minus, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Skeleton } from "./skeleton";

export interface StatCardProps {
  /** Card title displayed above the value */
  title: string;
  /** Main value to display (formatted by caller) */
  value: string | number;
  /** Optional subtitle below value */
  subtitle?: string;
  /** Lucide icon component */
  icon: LucideIcon;
  /** Trend indicator with direction and label */
  trend?: {
    value: number;
    direction?: "up" | "down" | "neutral";
    label?: string;
  };
  /** Visual status affecting icon background */
  status?: "success" | "warning" | "error" | "neutral";
  /** Loading state shows skeleton */
  isLoading?: boolean;
  /** Optional click handler for drill-down */
  onClick?: () => void;
  /** Animation delay for staggered entrance */
  delay?: number;
  /** Additional className for customization */
  className?: string;
}

const statusColors = {
  success: "text-green-600 bg-green-50",
  warning: "text-amber-600 bg-amber-50",
  error: "text-highlight bg-highlight/10",
  neutral: "text-muted bg-muted/10",
};

const trendIcons = {
  up: TrendingUp,
  down: TrendingDown,
  neutral: Minus,
};

const trendColors = {
  up: "text-green-600",
  down: "text-highlight",
  neutral: "text-dark/60",
};

/**
 * StatCard - Reusable stat display card with loading state and hover effects
 *
 * @example
 * <StatCard
 *   title="Totalt antall ladere"
 *   value={24}
 *   subtitle="8 tilkoblet"
 *   icon={Zap}
 *   status="success"
 *   trend={{ value: 12, direction: "up", label: "fra forrige mnd" }}
 * />
 */
export function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  status = "neutral",
  isLoading = false,
  onClick,
  delay = 0,
  className,
}: StatCardProps) {
  // Determine trend direction from value if not explicitly set
  const trendDirection =
    trend?.direction ??
    (trend
      ? trend.value > 0
        ? "up"
        : trend.value < 0
          ? "down"
          : "neutral"
      : undefined);

  const TrendIcon = trendDirection ? trendIcons[trendDirection] : null;

  if (isLoading) {
    return <Skeleton.Card className={className} />;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.3 }}
      onClick={onClick}
      className={cn(
        "stat-card p-5 lg:p-6",
        onClick && "cursor-pointer",
        className,
      )}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
    >
      <div className="flex items-start justify-between mb-4">
        <div
          className={cn(
            "w-11 h-11 lg:w-12 lg:h-12 rounded-xl flex items-center justify-center",
            statusColors[status],
          )}
        >
          <Icon className="w-5 h-5 lg:w-6 lg:h-6" />
        </div>
        {trend && TrendIcon && (
          <div className="flex items-center gap-1 text-sm">
            <TrendIcon
              className={cn("w-4 h-4", trendColors[trendDirection!])}
            />
            <span className={cn("font-medium", trendColors[trendDirection!])}>
              {trendDirection === "down" ? "" : "+"}
              {trend.value}%
            </span>
            {trend.label && (
              <span className="text-dark/60 hidden sm:inline">
                {trend.label}
              </span>
            )}
          </div>
        )}
      </div>
      <div>
        <p className="text-sm text-dark/60 mb-1">{title}</p>
        <p className="text-2xl lg:text-3xl font-bold text-dark">{value}</p>
        {subtitle && (
          <p className="text-sm text-dark/60 mt-1">{subtitle}</p>
        )}
      </div>
    </motion.div>
  );
}

/**
 * StatCardGrid - Grid wrapper with proper responsive columns
 */
export function StatCardGrid({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6",
        className,
      )}
    >
      {children}
    </div>
  );
}
