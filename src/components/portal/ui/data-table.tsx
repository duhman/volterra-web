"use client";

import { useState, useMemo } from "react";
import {
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Search,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Skeleton } from "./skeleton";

export interface DataTableColumn<T> {
  /** Unique key for the column */
  key: string;
  /** Column header label */
  header: string;
  /** Accessor function to get cell value */
  accessor: (row: T) => React.ReactNode;
  /** Sortable column (requires sortKey or uses key) */
  sortable?: boolean;
  /** Custom sort key if different from key */
  sortKey?: string;
  /** Sort accessor for custom sorting logic */
  sortAccessor?: (row: T) => string | number | Date;
  /** Hide column on mobile */
  hideOnMobile?: boolean;
  /** Column width class */
  width?: string;
  /** Cell alignment */
  align?: "left" | "center" | "right";
}

export interface DataTableProps<T> {
  /** Table data */
  data: T[];
  /** Column definitions */
  columns: DataTableColumn<T>[];
  /** Unique key extractor */
  keyExtractor: (row: T) => string;
  /** Loading state */
  isLoading?: boolean;
  /** Number of skeleton rows when loading */
  skeletonRows?: number;
  /** Empty state configuration */
  emptyState?: {
    icon: LucideIcon;
    title: string;
    description?: string;
    action?: React.ReactNode;
  };
  /** Row click handler */
  onRowClick?: (row: T) => void;
  /** Selected row key */
  selectedKey?: string;
  /** Enable search */
  searchable?: boolean;
  /** Search placeholder */
  searchPlaceholder?: string;
  /** Search filter function */
  searchFilter?: (row: T, query: string) => boolean;
  /** Default sort column key */
  defaultSortKey?: string;
  /** Default sort direction */
  defaultSortDirection?: "asc" | "desc";
  /** Additional className */
  className?: string;
}

type SortDirection = "asc" | "desc" | null;

/**
 * DataTable - Sortable, searchable table with mobile responsiveness
 *
 * @example
 * <DataTable
 *   data={users}
 *   columns={[
 *     { key: "name", header: "Navn", accessor: (u) => u.name, sortable: true },
 *     { key: "email", header: "E-post", accessor: (u) => u.email, hideOnMobile: true },
 *     { key: "role", header: "Rolle", accessor: (u) => <Badge>{u.role}</Badge> },
 *   ]}
 *   keyExtractor={(u) => u.id}
 *   emptyState={{ icon: Users, title: "Ingen brukere" }}
 * />
 */
export function DataTable<T>({
  data,
  columns,
  keyExtractor,
  isLoading = false,
  skeletonRows = 5,
  emptyState,
  onRowClick,
  selectedKey,
  searchable = false,
  searchPlaceholder = "Søk...",
  searchFilter,
  defaultSortKey,
  defaultSortDirection = "asc",
  className,
}: DataTableProps<T>) {
  const [sortKey, setSortKey] = useState<string | null>(defaultSortKey ?? null);
  const [sortDirection, setSortDirection] = useState<SortDirection>(
    defaultSortKey ? defaultSortDirection : null,
  );
  const [searchQuery, setSearchQuery] = useState("");

  // Handle column sort click
  const handleSort = (column: DataTableColumn<T>) => {
    if (!column.sortable) return;

    const key = column.sortKey ?? column.key;

    if (sortKey === key) {
      // Cycle: asc -> desc -> null
      if (sortDirection === "asc") {
        setSortDirection("desc");
      } else if (sortDirection === "desc") {
        setSortKey(null);
        setSortDirection(null);
      }
    } else {
      setSortKey(key);
      setSortDirection("asc");
    }
  };

  // Filter and sort data
  const processedData = useMemo(() => {
    let result = [...data];

    // Apply search filter
    if (searchQuery && searchFilter) {
      result = result.filter((row) => searchFilter(row, searchQuery));
    }

    // Apply sorting
    if (sortKey && sortDirection) {
      const column = columns.find(
        (c) => c.key === sortKey || c.sortKey === sortKey,
      );
      if (column) {
        result.sort((a, b) => {
          const aVal = column.sortAccessor
            ? column.sortAccessor(a)
            : String(column.accessor(a));
          const bVal = column.sortAccessor
            ? column.sortAccessor(b)
            : String(column.accessor(b));

          let comparison = 0;
          if (aVal < bVal) comparison = -1;
          if (aVal > bVal) comparison = 1;

          return sortDirection === "desc" ? -comparison : comparison;
        });
      }
    }

    return result;
  }, [data, columns, sortKey, sortDirection, searchQuery, searchFilter]);

  // Get sort icon for column
  const getSortIcon = (column: DataTableColumn<T>) => {
    if (!column.sortable) return null;

    const key = column.sortKey ?? column.key;
    const isActive = sortKey === key;

    if (!isActive) {
      return <ArrowUpDown className="w-4 h-4 text-dark/30" />;
    }

    return sortDirection === "asc" ? (
      <ArrowUp className="w-4 h-4 text-muted" />
    ) : (
      <ArrowDown className="w-4 h-4 text-muted" />
    );
  };

  // Loading state
  if (isLoading) {
    return (
      <div
        className={cn(
          "overflow-hidden rounded-xl border border-snow",
          className,
        )}
      >
        {searchable && (
          <div className="p-4 border-b border-snow">
            <Skeleton.Text className="h-10 w-64" />
          </div>
        )}
        <Skeleton.Table rows={skeletonRows} columns={columns.length} />
      </div>
    );
  }

  // Empty state
  if (processedData.length === 0 && emptyState) {
    const EmptyIcon = emptyState.icon;
    return (
      <div
        className={cn(
          "overflow-hidden rounded-xl border border-snow",
          className,
        )}
      >
        {searchable && (
          <div className="p-4 border-b border-snow">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark/40" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full max-w-xs pl-10 pr-4 py-2 rounded-lg border border-snow bg-white text-sm focus:outline-none focus:ring-2 focus:ring-coast focus:border-transparent"
              />
            </div>
          </div>
        )}
        <div className="flex flex-col items-center justify-center py-16 px-4">
          <div className="w-16 h-16 rounded-full bg-snow flex items-center justify-center mb-4">
            <EmptyIcon className="w-8 h-8 text-dark/40" />
          </div>
          <h3 className="text-lg font-semibold text-dark mb-1">
            {emptyState.title}
          </h3>
          {emptyState.description && (
            <p className="text-sm text-dark/60 mb-4 text-center max-w-sm">
              {emptyState.description}
            </p>
          )}
          {emptyState.action}
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn("overflow-hidden rounded-xl border border-snow", className)}
    >
      {/* Search bar */}
      {searchable && (
        <div className="p-4 border-b border-snow bg-white">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full max-w-xs pl-10 pr-4 py-2 rounded-lg border border-snow bg-white text-sm focus:outline-none focus:ring-2 focus:ring-coast focus:border-transparent transition-shadow"
            />
          </div>
        </div>
      )}

      {/* Table container with horizontal scroll */}
      <div className="overflow-x-auto">
        <table className="w-full">
          {/* Sticky header */}
          <thead className="bg-snow/50 sticky top-0 z-10">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={cn(
                    "px-4 py-3 text-left text-xs font-semibold text-dark/70 uppercase tracking-wider",
                    column.hideOnMobile && "hidden md:table-cell",
                    column.width,
                    column.align === "center" && "text-center",
                    column.align === "right" && "text-right",
                    column.sortable &&
                      "cursor-pointer select-none hover:bg-snow/80 transition-colors",
                  )}
                  onClick={() => handleSort(column)}
                >
                  <div
                    className={cn(
                      "flex items-center gap-1.5",
                      column.align === "center" && "justify-center",
                      column.align === "right" && "justify-end",
                    )}
                  >
                    {column.header}
                    {getSortIcon(column)}
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          {/* Body */}
          <tbody className="bg-white divide-y divide-snow">
            {processedData.map((row) => {
              const key = keyExtractor(row);
              const isSelected = selectedKey === key;

              return (
                <tr
                  key={key}
                  onClick={() => onRowClick?.(row)}
                  className={cn(
                    "transition-colors",
                    onRowClick && "cursor-pointer hover:bg-muted/5",
                    isSelected && "bg-muted/10",
                  )}
                >
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className={cn(
                        "px-4 py-3 text-sm text-dark",
                        column.hideOnMobile && "hidden md:table-cell",
                        column.width,
                        column.align === "center" && "text-center",
                        column.align === "right" && "text-right",
                      )}
                    >
                      {column.accessor(row)}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/**
 * DataTableMobileCard - Card-based display for mobile tables
 * Use this alongside DataTable for responsive table design
 */
export interface DataTableMobileCardProps {
  /** Primary title */
  title: React.ReactNode;
  /** Subtitle (optional) */
  subtitle?: React.ReactNode;
  /** Right side content (badge, status, etc.) */
  trailing?: React.ReactNode;
  /** Additional details as key-value pairs */
  details?: Array<{ label: string; value: React.ReactNode }>;
  /** Click handler */
  onClick?: () => void;
  /** Selected state */
  isSelected?: boolean;
  /** Additional className */
  className?: string;
}

export function DataTableMobileCard({
  title,
  subtitle,
  trailing,
  details,
  onClick,
  isSelected,
  className,
}: DataTableMobileCardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "portal-card p-4",
        onClick && "cursor-pointer touch-feedback",
        isSelected && "ring-2 ring-coast border-coast/30",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="min-w-0 flex-1">
          <h4 className="font-medium text-dark truncate">{title}</h4>
          {subtitle && (
            <p className="text-sm text-dark/60 truncate">{subtitle}</p>
          )}
        </div>
        {trailing && <div className="flex-shrink-0">{trailing}</div>}
      </div>

      {details && details.length > 0 && (
        <div className="grid grid-cols-2 gap-x-4 gap-y-1 mt-3 pt-3 border-t border-snow">
          {details.map((detail, index) => (
            <div key={index} className="text-sm">
              <span className="text-dark/50">{detail.label}: </span>
              <span className="text-dark">{detail.value}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
