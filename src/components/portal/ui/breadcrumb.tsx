"use client";

import { Fragment, useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  /** Display label */
  label: string;
  /** Navigation href (omit for current page) */
  href?: string;
  /** Lucide icon (optional) */
  icon?: LucideIcon;
}

export interface BreadcrumbProps {
  /** Breadcrumb items from root to current */
  items?: BreadcrumbItem[];
  /** Separator between items */
  separator?: React.ReactNode;
  /** Show home icon for first item */
  showHome?: boolean;
  /** Additional className */
  className?: string;
}

// Route labels for automatic breadcrumb generation - hoisted for performance
const ROUTE_LABELS: Readonly<Record<string, string>> = {
  "/no/portal": "Portal",
  "/no/portal/dashboard": "Dashboard",
  "/no/portal/facility": "Ladere",
  "/no/portal/finance": "Økonomi",
  "/no/portal/users": "Brukere",
  "/no/portal/onboarding": "Onboarding",
  "/no/portal/tools": "Verktøy",
  "/no/portal/tools/presentation-generator": "Presentasjonsgenerator",
};

/**
 * Build breadcrumb items from current path
 * Note: This is a pure function, so memoization at call site is recommended
 */
function buildBreadcrumbs(pathname: string): BreadcrumbItem[] {
  const segments = pathname.split("/").filter(Boolean);
  const items: BreadcrumbItem[] = [];

  let currentPath = "";
  for (let i = 0; i < segments.length; i++) {
    currentPath += `/${segments[i]}`;

    // Skip 'no' segment in display
    if (segments[i] === "no") continue;

    // Skip 'portal' as it's not a navigable page itself
    if (segments[i] === "portal" && i < segments.length - 1) continue;

    const label = ROUTE_LABELS[currentPath];
    if (label) {
      const isLast = i === segments.length - 1;
      items.push({
        label,
        href: isLast ? undefined : currentPath,
      });
    }
  }

  return items;
}

/**
 * Breadcrumb - Navigation hierarchy display
 *
 * @example
 * // Auto-generate from current route
 * <Breadcrumb />
 *
 * @example
 * // Manual items
 * <Breadcrumb items={[
 *   { label: "Dashboard", href: "/no/portal/dashboard" },
 *   { label: "Ladere" }
 * ]} />
 */
export function Breadcrumb({
  items,
  separator,
  showHome = true,
  className,
}: BreadcrumbProps) {
  const pathname = usePathname();

  // Memoize breadcrumb items to avoid recalculation on unrelated re-renders
  const breadcrumbItems = useMemo(
    () => items ?? buildBreadcrumbs(pathname),
    [items, pathname],
  );

  // Don't render if only one item (current page with no parent)
  if (breadcrumbItems.length <= 1) return null;

  return (
    <nav
      aria-label="Brødsmulesti"
      className={cn(
        "hidden lg:flex items-center gap-2 text-sm mb-4",
        className,
      )}
    >
      <ol className="flex items-center gap-2" role="list">
        {showHome && breadcrumbItems.length > 0 && (
          <>
            <li>
              <Link
                href="/no/portal/dashboard"
                className="text-dark/50 hover:text-muted transition-colors"
                aria-label="Hjem"
              >
                <Home className="w-4 h-4" />
              </Link>
            </li>
            <li
              className="text-dark/30"
              aria-hidden="true"
              role="presentation"
            >
              {separator ?? <ChevronRight className="w-3 h-3" />}
            </li>
          </>
        )}

        {breadcrumbItems.map((item, index) => {
          const isLast = index === breadcrumbItems.length - 1;
          const Icon = item.icon;

          return (
            <Fragment key={item.label}>
              <li>
                {item.href && !isLast ? (
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-dark/60 hover:text-muted transition-colors"
                  >
                    {Icon && <Icon className="w-4 h-4" />}
                    {item.label}
                  </Link>
                ) : (
                  <span
                    className="inline-flex items-center gap-1.5 font-medium text-dark"
                    aria-current="page"
                  >
                    {Icon && <Icon className="w-4 h-4" />}
                    {item.label}
                  </span>
                )}
              </li>
              {!isLast && (
                <li
                  className="text-dark/30"
                  aria-hidden="true"
                  role="presentation"
                >
                  {separator ?? <ChevronRight className="w-3 h-3" />}
                </li>
              )}
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
