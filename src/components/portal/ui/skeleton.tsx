"use client";

import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Base Skeleton - Uses shimmer animation from globals.css
 */
export function Skeleton({ className, style }: SkeletonProps) {
  return (
    <div
      className={cn("skeleton rounded-md bg-gallery", className)}
      style={style}
      aria-hidden="true"
    />
  );
}

/**
 * Skeleton.Text - Single line of text
 */
function SkeletonText({
  className,
  width = "w-full",
}: SkeletonProps & { width?: string }) {
  return <Skeleton className={cn("h-4", width, className)} />;
}

/**
 * Skeleton.Avatar - Circular avatar placeholder
 */
function SkeletonAvatar({
  className,
  size = "md",
}: SkeletonProps & { size?: "sm" | "md" | "lg" }) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-12 h-12",
  };
  return (
    <Skeleton className={cn("rounded-full", sizeClasses[size], className)} />
  );
}

/**
 * Skeleton.Card - Full stat card skeleton
 */
function SkeletonCard({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        "bg-white rounded-xl p-5 border border-snow space-y-4",
        className,
      )}
      aria-hidden="true"
    >
      <div className="flex items-start justify-between">
        <Skeleton className="w-12 h-12 rounded-xl" />
        <Skeleton className="w-16 h-5 rounded-md" />
      </div>
      <div className="space-y-2">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-8 w-32" />
        <Skeleton className="h-3 w-20" />
      </div>
    </div>
  );
}

/**
 * Skeleton.Table - Table rows skeleton
 */
function SkeletonTable({
  rows = 5,
  columns = 4,
  className,
}: SkeletonProps & { rows?: number; columns?: number }) {
  return (
    <div className={cn("space-y-3", className)} aria-hidden="true">
      {/* Header */}
      <div className="flex gap-4 pb-3 border-b border-snow">
        {Array.from({ length: columns }).map((_, i) => (
          <Skeleton key={i} className="h-4 flex-1" />
        ))}
      </div>
      {/* Rows */}
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div key={rowIndex} className="flex gap-4 py-2">
          {Array.from({ length: columns }).map((_, colIndex) => (
            <Skeleton
              key={colIndex}
              className="h-5 flex-1"
              style={{
                animationDelay: `${(rowIndex * columns + colIndex) * 50}ms`,
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

/**
 * Skeleton.List - List items skeleton
 */
function SkeletonList({
  items = 3,
  className,
}: SkeletonProps & { items?: number }) {
  return (
    <div className={cn("space-y-4", className)} aria-hidden="true">
      {Array.from({ length: items }).map((_, i) => (
        <div key={i} className="flex items-center gap-3">
          <SkeletonAvatar size="md" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Skeleton.Grid - Grid of cards skeleton
 */
function SkeletonGrid({
  count = 4,
  className,
}: SkeletonProps & { count?: number }) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4",
        className,
      )}
      aria-hidden="true"
    >
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}

// Attach compound components
Skeleton.Text = SkeletonText;
Skeleton.Avatar = SkeletonAvatar;
Skeleton.Card = SkeletonCard;
Skeleton.Table = SkeletonTable;
Skeleton.List = SkeletonList;
Skeleton.Grid = SkeletonGrid;
