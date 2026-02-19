"use client";

import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Zap,
  Wallet,
  Users,
  ClipboardList,
  LogOut,
  Menu,
  X,
  ChevronRight,
  ChevronLeft,
  Building2,
} from "lucide-react";
import {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
  type ReactNode,
} from "react";
import { usePortalAuth } from "./PortalAuthContext";
import { cn } from "@/lib/utils";
import { Toaster } from "./ui/toast";
import { CommandPalette, CommandPaletteTrigger } from "./CommandPalette";

// ============================================
// Static data hoisted outside component
// ============================================

interface NavItem {
  label: string;
  href: string;
  icon: typeof LayoutDashboard;
}

interface NavGroup {
  label: string;
  items: NavItem[];
}

// Grouped navigation for semantic organization - hoisted for performance
const NAV_GROUPS: readonly NavGroup[] = [
  {
    label: "Oversikt",
    items: [
      {
        label: "Dashboard",
        href: "/no/portal/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    label: "Drift",
    items: [
      {
        label: "Ladere",
        href: "/no/portal/facility",
        icon: Zap,
      },
      {
        label: "Økonomi",
        href: "/no/portal/finance",
        icon: Wallet,
      },
    ],
  },
  {
    label: "Admin",
    items: [
      {
        label: "Brukere",
        href: "/no/portal/users",
        icon: Users,
      },
      {
        label: "Onboarding",
        href: "/no/portal/onboarding",
        icon: ClipboardList,
      },
    ],
  },
] as const;

// Flat list for mobile and collapsed view - computed once at module level
const NAV_ITEMS: readonly NavItem[] = NAV_GROUPS.flatMap((g) => g.items);

// Shared transition timing constants - hoisted for performance
const TRANSITION_DURATION = 250; // ms
const TRANSITION_EASING = "cubic-bezier(0.4, 0, 0.2, 1)";
const COLLAPSE_DELAY = 1000; // ms - wait before collapsing
const EXPAND_DURATION = 150; // ms - fast expand on hover
const COLLAPSE_DURATION = 150; // ms - fast collapse after delay

// Pre-computed transition style objects to avoid recreation
const TRANSITION_STYLES = {
  expand: { transition: `all ${EXPAND_DURATION}ms ${TRANSITION_EASING}` },
  collapse: { transition: `all ${COLLAPSE_DURATION}ms ${TRANSITION_EASING}` },
  normal: { transition: `all ${TRANSITION_DURATION}ms ${TRANSITION_EASING}` },
} as const;

interface PortalLayoutProps {
  children: ReactNode;
}

export function PortalLayout({ children }: PortalLayoutProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, facility, logout } = usePortalAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Collapsible sidebar state
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const collapseTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Load collapsed state from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("portal-sidebar-collapsed");
    if (stored === "true") {
      setIsCollapsed(true);
    }
  }, []);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (collapseTimeoutRef.current) {
        clearTimeout(collapseTimeoutRef.current);
      }
    };
  }, []);

  // Effective state: show expanded if not collapsed OR if hovering while collapsed
  const showExpanded = !isCollapsed || isHovering;

  const handleMouseEnter = useCallback(() => {
    if (isCollapsed) {
      // Clear any pending collapse
      if (collapseTimeoutRef.current) {
        clearTimeout(collapseTimeoutRef.current);
        collapseTimeoutRef.current = null;
      }
      // Fast expand on hover
      setIsHovering(true);
    }
  }, [isCollapsed]);

  const handleMouseLeave = useCallback(() => {
    if (isCollapsed) {
      // Clear any existing timeout
      if (collapseTimeoutRef.current) {
        clearTimeout(collapseTimeoutRef.current);
      }
      // Delay collapse by 1 second
      collapseTimeoutRef.current = setTimeout(() => {
        setIsHovering(false);
        collapseTimeoutRef.current = null;
      }, COLLAPSE_DELAY);
    }
  }, [isCollapsed]);

  const handleToggleCollapse = () => {
    // Clear any pending collapse timeout
    if (collapseTimeoutRef.current) {
      clearTimeout(collapseTimeoutRef.current);
      collapseTimeoutRef.current = null;
    }
    const newValue = !isCollapsed;
    setIsCollapsed(newValue);
    localStorage.setItem("portal-sidebar-collapsed", String(newValue));
    // Reset hover state when toggling
    setIsHovering(false);
  };

  const handleLogout = () => {
    logout();
    router.push("/no/portal");
  };

  // Memoize transition style to avoid object recreation on every render
  const transitionStyle = useMemo(() => {
    if (isHovering && isCollapsed) {
      // Expanding on hover - fast
      return TRANSITION_STYLES.expand;
    } else if (isCollapsed && !isHovering) {
      // Collapsing after delay - fast
      return TRANSITION_STYLES.collapse;
    } else {
      // Normal transitions
      return TRANSITION_STYLES.normal;
    }
  }, [isCollapsed, isHovering]);

  return (
    <div className="min-h-screen bg-snow flex">
      {/* Desktop Sidebar */}
      <aside
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={transitionStyle}
        className={cn(
          "hidden lg:flex flex-col bg-dark text-white relative z-10 h-screen sticky top-0",
          showExpanded ? "w-64" : "w-16",
        )}
      >
        {/* Collapse Toggle Button */}
        <button
          onClick={handleToggleCollapse}
          style={transitionStyle}
          className="absolute -right-3 top-8 w-6 h-6 rounded-full bg-dark border-2 border-snow
                     flex items-center justify-center hover:bg-sea z-10 shadow-md"
          aria-label={isCollapsed ? "Utvid sidebar" : "Minimer sidebar"}
        >
          <ChevronLeft
            style={transitionStyle}
            className={cn("w-3 h-3 text-white", isCollapsed && "rotate-180")}
          />
        </button>

        {/* Logo */}
        <div
          style={transitionStyle}
          className={cn("p-6", !showExpanded && "p-3 flex justify-center")}
        >
          <Link
            href="/no/portal/dashboard"
            className={cn(
              "flex items-center",
              showExpanded ? "gap-3" : "justify-center",
            )}
          >
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0 p-2">
              <Image
                src="/volterra-logo-symbol-green.svg"
                alt="Volterra"
                width={24}
                height={24}
                className="w-full h-full"
              />
            </div>
            {showExpanded && (
              <div className="flex flex-col">
                <span className="text-lg font-semibold leading-tight">
                  Volterra
                </span>
                <span className="text-xs text-white/60 leading-tight">
                  Kundeportal
                </span>
              </div>
            )}
          </Link>
        </div>

        {/* Facility Info */}
        <div
          style={transitionStyle}
          className={cn(
            "px-4 overflow-hidden",
            showExpanded
              ? "opacity-100 max-h-24 mb-6"
              : "opacity-0 max-h-0 mb-0",
          )}
        >
          <div className="bg-white/10 rounded-xl p-4">
            <div className="flex items-center gap-3 mb-2">
              <Building2 className="w-5 h-5 text-muted flex-shrink-0" />
              <span className="text-sm font-medium truncate">
                {facility.name}
              </span>
            </div>
            <p className="text-xs text-white/60 truncate">{facility.address}</p>
          </div>
        </div>

        {/* Navigation - Grouped when expanded, flat when collapsed */}
        <nav
          style={transitionStyle}
          className={cn(
            "flex-1 overflow-y-auto overflow-x-hidden",
            showExpanded ? "px-4 space-y-4" : "px-2 space-y-1",
          )}
        >
          {showExpanded
            ? // Grouped view when expanded
              NAV_GROUPS.map((group) => (
                <div key={group.label}>
                  <h3
                    style={transitionStyle}
                    className="text-xs font-semibold text-white/40 uppercase tracking-wider px-4 mb-2"
                  >
                    {group.label}
                  </h3>
                  <div className="space-y-1">
                    {group.items.map((item) => {
                      const isActive = pathname === item.href;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          style={transitionStyle}
                          className={cn(
                            "flex items-center py-3 px-4 gap-3 rounded-xl",
                            isActive
                              ? "bg-white/10 text-white"
                              : "text-white/70 hover:bg-white/5 hover:text-white",
                          )}
                        >
                          <item.icon className="w-5 h-5 flex-shrink-0" />
                          <span className="font-medium whitespace-nowrap">
                            {item.label}
                          </span>
                          {isActive && (
                            <ChevronRight className="w-4 h-4 ml-auto flex-shrink-0" />
                          )}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))
            : // Flat view when collapsed
              NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    style={transitionStyle}
                    className={cn(
                      "flex items-center py-3 rounded-xl relative group justify-center",
                      isActive
                        ? "bg-white/10 text-white"
                        : "text-white/70 hover:bg-white/5 hover:text-white",
                    )}
                  >
                    <item.icon className="w-5 h-5 flex-shrink-0" />
                    {/* Tooltip when collapsed */}
                    <div className="absolute left-full ml-3 px-3 py-1.5 bg-sea rounded-md text-sm whitespace-nowrap z-50 shadow-lg pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                      {item.label}
                    </div>
                  </Link>
                );
              })}
        </nav>

        {/* User & Logout */}
        <div
          style={transitionStyle}
          className={cn(
            "p-4 border-t border-white/10",
            !showExpanded && "px-2",
          )}
        >
          <div
            style={transitionStyle}
            className={cn(
              "flex items-center mb-4",
              showExpanded ? "gap-3 px-2" : "justify-center px-0 mb-2",
            )}
          >
            <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-dark font-bold flex-shrink-0">
              {user?.name?.charAt(0) || "?"}
            </div>
            <div
              style={transitionStyle}
              className={cn(
                "min-w-0 overflow-hidden",
                showExpanded ? "flex-1 opacity-100" : "w-0 opacity-0",
              )}
            >
              <p className="text-sm font-medium truncate">{user?.name}</p>
              <p className="text-xs text-white/60 truncate">{user?.role}</p>
            </div>
          </div>

          {/* Logout button */}
          <button
            onClick={handleLogout}
            style={transitionStyle}
            className={cn(
              "flex items-center justify-center gap-2 rounded-md border border-white/20",
              "text-white/90 hover:bg-white/10 hover:text-white text-sm font-medium",
              showExpanded ? "w-full px-4 py-2" : "w-full py-2",
            )}
          >
            <LogOut className="w-4 h-4 flex-shrink-0" />
            <span
              style={transitionStyle}
              className={cn(
                "whitespace-nowrap",
                showExpanded
                  ? "opacity-100 max-w-24"
                  : "opacity-0 max-w-0 overflow-hidden",
              )}
            >
              Logg ut
            </span>
          </button>
        </div>
      </aside>

      {/* Mobile Header - with safe area support */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-dark text-white safe-top">
        <div className="flex items-center justify-between p-4 gap-2">
          <Link href="/no/portal/dashboard" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center p-1.5">
              <Image
                src="/volterra-logo-symbol-green.svg"
                alt="Volterra"
                width={20}
                height={20}
                className="w-full h-full"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-semibold leading-tight">Volterra</span>
              <span className="text-xs text-white/60 leading-tight">
                Kundeportal
              </span>
            </div>
          </Link>
          <div className="flex items-center gap-1">
            {/* Search trigger for mobile */}
            <CommandPaletteTrigger className="p-2 bg-transparent hover:bg-white/10" />
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg hover:bg-white/10"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 bg-dark border-t border-white/10 shadow-xl"
          >
            <div className="p-4">
              {/* Facility Info */}
              <div className="bg-white/10 rounded-xl p-3 mb-4">
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-muted" />
                  <span className="text-sm font-medium">{facility.name}</span>
                </div>
              </div>

              {/* Nav Items */}
              <nav className="space-y-1 mb-4">
                {NAV_ITEMS.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={cn(
                        "flex items-center gap-3 px-4 py-3 rounded-xl transition-colors",
                        isActive
                          ? "bg-white/10 text-white"
                          : "text-white/70 hover:bg-white/5",
                      )}
                    >
                      <item.icon className="w-5 h-5" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>

              {/* User & Logout */}
              <div className="pt-4 border-t border-white/10">
                <div className="flex items-center gap-3 px-2 mb-4">
                  <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-dark font-bold">
                    {user?.name?.charAt(0) || "?"}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{user?.name}</p>
                    <p className="text-xs text-white/60">{user?.role}</p>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-md
                           border border-white/20 text-white/90 hover:bg-white/10 hover:text-white
                           transition-colors text-sm font-medium"
                >
                  <LogOut className="w-4 h-4" />
                  Logg ut
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Main Content - with safe area support */}
      <main className="flex-1 lg:ml-0 pt-16 lg:pt-0">
        <div className="p-6 lg:p-8 safe-bottom">{children}</div>
      </main>

      {/* Toast Notifications */}
      <Toaster />

      {/* Command Palette (Cmd+K) */}
      <CommandPalette />
    </div>
  );
}
