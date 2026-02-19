"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Zap,
  TrendingUp,
  Users,
  ClipboardCheck,
  Wrench,
  Search,
  Command as CommandIcon,
  LogOut,
  HelpCircle,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { usePortalAuth } from "./PortalAuthContext";

interface CommandItem {
  id: string;
  label: string;
  icon: LucideIcon;
  shortcut?: string;
  action: () => void;
  keywords?: string[];
}

interface CommandGroup {
  heading: string;
  items: CommandItem[];
}

/**
 * CommandPalette - Cmd+K navigation for portal
 *
 * Features:
 * - Keyboard shortcut (Cmd+K or Ctrl+K)
 * - Grouped navigation items
 * - Fuzzy search
 * - Recent items (future enhancement)
 */
export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { logout, facility } = usePortalAuth();

  // Toggle with Cmd+K or Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
      // Also open with / when not in input
      if (
        e.key === "/" &&
        !["INPUT", "TEXTAREA"].includes((e.target as HTMLElement).tagName)
      ) {
        e.preventDefault();
        setOpen(true);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const navigate = useCallback(
    (path: string) => {
      router.push(path);
      setOpen(false);
    },
    [router],
  );

  const handleLogout = useCallback(() => {
    logout();
    setOpen(false);
  }, [logout]);

  // Memoize command groups to prevent recreation on every render
  const groups = useMemo<CommandGroup[]>(
    () => [
      {
        heading: "Oversikt",
        items: [
          {
            id: "dashboard",
            label: "Dashboard",
            icon: LayoutDashboard,
            shortcut: "G D",
            action: () => navigate("/no/portal/dashboard"),
            keywords: ["hjem", "oversikt", "home"],
          },
        ],
      },
      {
        heading: "Drift",
        items: [
          {
            id: "facility",
            label: "Ladere",
            icon: Zap,
            shortcut: "G L",
            action: () => navigate("/no/portal/facility"),
            keywords: ["chargers", "stasjoner", "facility"],
          },
          {
            id: "finance",
            label: "Økonomi",
            icon: TrendingUp,
            shortcut: "G Ø",
            action: () => navigate("/no/portal/finance"),
            keywords: ["finans", "inntekter", "costs"],
          },
        ],
      },
      {
        heading: "Admin",
        items: [
          {
            id: "users",
            label: "Brukere",
            icon: Users,
            shortcut: "G B",
            action: () => navigate("/no/portal/users"),
            keywords: ["members", "abonnenter", "styret"],
          },
          {
            id: "onboarding",
            label: "Onboarding",
            icon: ClipboardCheck,
            shortcut: "G O",
            action: () => navigate("/no/portal/onboarding"),
            keywords: ["installasjon", "setup", "checklist"],
          },
          {
            id: "tools",
            label: "Verktøy",
            icon: Wrench,
            action: () => navigate("/no/portal/tools"),
            keywords: ["tools", "utilities"],
          },
        ],
      },
      {
        heading: "Handlinger",
        items: [
          {
            id: "help",
            label: "Hjelp & Support",
            icon: HelpCircle,
            action: () => window.open("mailto:support@volterra.example.com", "_blank"),
            keywords: ["support", "kontakt", "help"],
          },
          {
            id: "logout",
            label: "Logg ut",
            icon: LogOut,
            action: handleLogout,
            keywords: ["signout", "exit"],
          },
        ],
      },
    ],
    [navigate, handleLogout],
  );

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 bg-dark/20 backdrop-blur-sm z-50"
            onClick={() => setOpen(false)}
          />

          {/* Command dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="fixed top-[20%] left-1/2 -translate-x-1/2 w-full max-w-lg z-50 px-4"
          >
            <Command
              className="bg-white rounded-xl shadow-2xl border border-snow overflow-hidden"
              loop
            >
              {/* Search input */}
              <div className="flex items-center gap-3 px-4 border-b border-snow">
                <Search className="w-4 h-4 text-dark/40 flex-shrink-0" />
                <Command.Input
                  placeholder={`Søk i ${facility?.name ?? "portalen"}...`}
                  className="w-full py-4 text-sm bg-transparent outline-none placeholder:text-dark/40"
                  autoFocus
                />
                <kbd className="hidden sm:flex items-center gap-1 px-2 py-1 text-xs font-medium text-dark/50 bg-snow rounded">
                  ESC
                </kbd>
              </div>

              {/* Results */}
              <Command.List className="max-h-[320px] overflow-y-auto p-2">
                <Command.Empty className="py-8 text-center text-sm text-dark/50">
                  Ingen resultater funnet.
                </Command.Empty>

                {groups.map((group) => (
                  <Command.Group
                    key={group.heading}
                    heading={group.heading}
                    className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-dark/50 [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider"
                  >
                    {group.items.map((item) => (
                      <Command.Item
                        key={item.id}
                        value={`${item.label} ${item.keywords?.join(" ") ?? ""}`}
                        onSelect={item.action}
                        className={cn(
                          "flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer",
                          "text-sm text-dark",
                          "aria-selected:bg-muted/10 aria-selected:text-muted",
                          "transition-colors",
                        )}
                      >
                        <item.icon className="w-4 h-4 flex-shrink-0" />
                        <span className="flex-1">{item.label}</span>
                        {item.shortcut && (
                          <kbd className="hidden sm:inline text-xs text-dark/40 font-mono">
                            {item.shortcut}
                          </kbd>
                        )}
                      </Command.Item>
                    ))}
                  </Command.Group>
                ))}
              </Command.List>

              {/* Footer */}
              <div className="flex items-center justify-between px-4 py-2.5 border-t border-snow bg-snow/30">
                <div className="flex items-center gap-3 text-xs text-dark/50">
                  <span className="flex items-center gap-1">
                    <kbd className="px-1.5 py-0.5 bg-white rounded border border-snow">
                      ↑
                    </kbd>
                    <kbd className="px-1.5 py-0.5 bg-white rounded border border-snow">
                      ↓
                    </kbd>
                    <span className="ml-1">naviger</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <kbd className="px-1.5 py-0.5 bg-white rounded border border-snow">
                      ↵
                    </kbd>
                    <span className="ml-1">velg</span>
                  </span>
                </div>
                <div className="flex items-center gap-1 text-xs text-dark/40">
                  <CommandIcon className="w-3 h-3" />
                  <span>K</span>
                </div>
              </div>
            </Command>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

/**
 * CommandPaletteTrigger - Button to open command palette
 * For mobile or visible trigger
 */
export function CommandPaletteTrigger({ className }: { className?: string }) {
  // Dispatch keyboard event to trigger command palette
  const handleClick = useCallback(() => {
    const event = new KeyboardEvent("keydown", {
      key: "k",
      metaKey: true,
      bubbles: true,
    });
    document.dispatchEvent(event);
  }, []);

  return (
    <button
      onClick={handleClick}
      className={cn(
        "flex items-center gap-2 px-3 py-1.5 rounded-lg",
        "bg-snow/50 hover:bg-snow text-dark/60 hover:text-dark",
        "text-sm transition-colors",
        className,
      )}
      aria-label="Åpne søk (Cmd+K)"
    >
      <Search className="w-4 h-4" aria-hidden="true" />
      <span className="hidden sm:inline">Søk...</span>
      <kbd className="hidden sm:flex items-center gap-0.5 text-xs text-dark/40 ml-2" aria-hidden="true">
        <CommandIcon className="w-3 h-3" />K
      </kbd>
    </button>
  );
}
