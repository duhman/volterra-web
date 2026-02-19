"use client";

import { type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FilterChipProps {
  /** Chip label */
  children: React.ReactNode;
  /** Active state */
  active?: boolean;
  /** Click handler */
  onClick?: () => void;
  /** Optional count badge */
  count?: number;
  /** Disabled state */
  disabled?: boolean;
  /** Size variant */
  size?: "sm" | "md";
  /** Optional icon */
  icon?: LucideIcon;
  /** Additional className */
  className?: string;
}

/**
 * FilterChip - Filter button with active state and optional count
 *
 * @example
 * <FilterChip active={filter === "online"} onClick={() => setFilter("online")}>
 *   Tilkoblet
 * </FilterChip>
 */
export function FilterChip({
  children,
  active = false,
  onClick,
  count,
  disabled = false,
  size = "md",
  icon: Icon,
  className,
}: FilterChipProps) {
  const sizeClasses = {
    sm: "px-2.5 py-1 text-xs gap-1.5",
    md: "px-3 py-1.5 text-sm gap-2",
  };

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "inline-flex items-center rounded-full font-medium whitespace-nowrap",
        "transition-all duration-150",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coast focus-visible:ring-offset-2",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        sizeClasses[size],
        active
          ? "bg-dark text-white"
          : "bg-snow text-dark/80 hover:bg-snow/80 hover:text-dark",
        className,
      )}
    >
      {Icon && <Icon className={cn(size === "sm" ? "w-3 h-3" : "w-4 h-4")} />}
      {children}
      {typeof count === "number" && (
        <span
          className={cn(
            "rounded-full font-semibold",
            size === "sm" ? "px-1.5 py-0.5 text-[10px]" : "px-2 py-0.5 text-xs",
            active ? "bg-white/20 text-white" : "bg-dark/10 text-dark",
          )}
        >
          {count}
        </span>
      )}
    </button>
  );
}

export interface FilterChipGroupProps {
  /** Currently selected value(s) */
  value: string | string[];
  /** Change handler */
  onChange: (value: string | string[]) => void;
  /** Allow multiple selection */
  multiple?: boolean;
  /** Children (FilterChip components) */
  children: React.ReactNode;
  /** Additional className */
  className?: string;
}

/**
 * FilterChipGroup - Container for managing filter chip selection
 *
 * @example
 * <FilterChipGroup value={filter} onChange={setFilter}>
 *   <FilterChip value="all">Alle</FilterChip>
 *   <FilterChip value="online">Tilkoblet</FilterChip>
 *   <FilterChip value="offline">Frakoblet</FilterChip>
 * </FilterChipGroup>
 */
export function FilterChipGroup({ children, className }: FilterChipGroupProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-2",
        // Mobile: horizontal scroll without visible scrollbar
        "overflow-x-auto pb-1 lg:pb-0 lg:overflow-visible",
        "scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none]",
        "[&::-webkit-scrollbar]:hidden",
        className,
      )}
      role="group"
      aria-label="Filter options"
    >
      {children}
    </div>
  );
}
