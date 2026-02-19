"use client";

import { cn } from "@/lib/utils";

export interface CircularProgressProps {
  /** Progress value 0-100 */
  value: number;
  /** Size preset or custom number (px) */
  size?: "sm" | "md" | "lg" | number;
  /** Stroke width */
  strokeWidth?: number;
  /** Track color (unfilled portion) */
  trackColor?: string;
  /** Progress color (or auto based on value) */
  progressColor?: string;
  /** Auto color based on thresholds */
  autoColor?: {
    low: number; // Below this = red
    medium: number; // Below this = amber, above = green
  };
  /** Show value label in center */
  showValue?: boolean;
  /** Custom center content */
  children?: React.ReactNode;
  /** Animation on mount */
  animate?: boolean;
  /** Additional className */
  className?: string;
}

const sizeMaps = {
  sm: { size: 48, stroke: 4 },
  md: { size: 64, stroke: 6 },
  lg: { size: 80, stroke: 8 },
};

/**
 * CircularProgress - Circular gauge indicator
 *
 * @example
 * <CircularProgress value={75} autoColor={{ low: 30, medium: 70 }} />
 *
 * @example
 * <CircularProgress value={100} size="lg" showValue>
 *   <span className="text-xs">Complete</span>
 * </CircularProgress>
 */
export function CircularProgress({
  value,
  size = "md",
  strokeWidth: customStrokeWidth,
  trackColor = "#f0f0f0",
  progressColor,
  autoColor,
  showValue = true,
  children,
  animate = true,
  className,
}: CircularProgressProps) {
  // Resolve size
  const dimensions =
    typeof size === "number"
      ? { size, stroke: customStrokeWidth ?? 6 }
      : sizeMaps[size];

  const { size: diameter, stroke } = dimensions;
  const strokeW = customStrokeWidth ?? stroke;

  // Calculate SVG parameters
  const radius = (diameter - strokeW) / 2;
  const circumference = 2 * Math.PI * radius;
  const clampedValue = Math.min(100, Math.max(0, value));
  const offset = circumference - (clampedValue / 100) * circumference;

  // Determine color
  let color = progressColor;
  if (!color && autoColor) {
    if (clampedValue < autoColor.low) {
      color = "#ED5A6C"; // froly - red
    } else if (clampedValue < autoColor.medium) {
      color = "#F59E0B"; // amber-500
    } else {
      color = "#10B981"; // green-500
    }
  }
  color = color ?? "#5AA4B8"; // coast - default

  return (
    <div
      className={cn(
        "relative inline-flex items-center justify-center",
        className,
      )}
      style={{ width: diameter, height: diameter }}
      role="progressbar"
      aria-valuenow={clampedValue}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <svg
        width={diameter}
        height={diameter}
        className="-rotate-90"
        aria-hidden="true"
      >
        {/* Track */}
        <circle
          cx={diameter / 2}
          cy={diameter / 2}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeW}
        />
        {/* Progress */}
        <circle
          cx={diameter / 2}
          cy={diameter / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeW}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{
            transition: animate ? "stroke-dashoffset 0.5s ease-out" : undefined,
          }}
        />
      </svg>

      {/* Center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {showValue && !children && (
          <span className="text-sm font-bold text-dark">
            {Math.round(clampedValue)}%
          </span>
        )}
        {children}
      </div>
    </div>
  );
}
