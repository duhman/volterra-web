"use client";

import Link from "next/link";
import { useState, useEffect, useCallback, useRef, useId } from "react";
import { Menu, X, ChevronDown, ChevronRight, ArrowRight } from "lucide-react";
import { VolterraLogo } from "@/components/icons/VolterraLogo";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { motion, useScroll, useMotionValueEvent, useReducedMotion } from "framer-motion";
import * as VisuallyHidden from "@radix-ui/react-visually-hidden";

interface NavLink {
  title: string;
  href: string;
  featured?: boolean;
  description?: string;
}

interface NavItem {
  title: string;
  href: string;
  children?: NavLink[];
  featuredLink?: NavLink;
}

const navigation: NavItem[] = [
  {
    title: "For styret",
    href: "/no/for-styret",
    children: [
      {
        title: "For deg som allerede er kunde",
        href: "/no/for-styret/for-deg-som-allerede-er-kunde",
        description: "Tilgang til kundeportal og support",
      },
      {
        title: "Kundeportal (demo)",
        href: "/no/portal",
        description: "Se hvordan portalen fungerer",
      },
      {
        title: "Elbillading i borettslag og sameie",
        href: "/no/for-styret/elbillading-til-borettslag-og-sameie",
        description: "Komplett ladeløsning for fellesskapet",
      },
      {
        title: "Administrasjon av ladeanlegg",
        href: "/no/for-styret/elbillading-til-borettslag-og-sameie/drift-av-ladeanlegg",
        description: "Vi tar oss av driften",
      },
      {
        title: "Installere elbilladere",
        href: "/no/for-styret/elbillading-til-borettslag-og-sameie/installere-elbilladere",
        description: "Smidig installasjonsprosess",
      },
      {
        title: "Priskalkulator",
        href: "/no/pris-elbillader#priskalkulator",
        description: "Beregn kostnad for ditt anlegg",
      },
    ],
    featuredLink: {
      title: "Få skreddersydd tilbud",
      href: "/no/kontaktskjema",
      featured: true,
    },
  },
  {
    title: "For beboere",
    href: "/no/for-beboere",
    children: [
      {
        title: "Se priser og abonnement",
        href: "/no/for-beboere/ladeabonnement-elbil",
        description: "Enkle og transparente priser",
      },
      {
        title: "Driver Portal (demo)",
        href: "/no/portal/driver",
        description: "Manage your charging and subscriptions",
      },
    ],
    featuredLink: {
      title: "Bestill lading",
      href: "/no/drivers/onboarding",
      featured: true,
    },
  },
  {
    title: "For installatører",
    href: "/no/for-installatorer",
    children: [
      {
        title: "Bli vår installatørpartner",
        href: "/no/for-installatorer/bli-var-installatorpartner",
        description: "Samarbeid med Norges største",
      },
      {
        title: "HMS for installatører",
        href: "/no/for-installatorer/hms",
        description: "Sikkerhet og retningslinjer",
      },
    ],
    featuredLink: {
      title: "Kontakt oss",
      href: "/no/bli-var-installatorpartner#no-installer-kontaktskjema",
      featured: true,
    },
  },
  {
    title: "Om Volterra",
    href: "/no/om-oss",
    children: [
      {
        title: "Vår historie",
        href: "/no/om-oss/var-historie",
        description: "Fra oppstart til i dag",
      },
      {
        title: "Dette er Volterra",
        href: "/no/om-oss/dette-er-volterra",
        description: "Vår visjon og verdier",
      },
      {
        title: "Kundecase",
        href: "/no/om-oss/kundecase",
        description: "Se hva kundene våre sier",
      },
      {
        title: "Jobb med oss",
        href: "https://career.volterra.example.com/",
        description: "Bli en del av teamet",
      },
      {
        title: "Artikler",
        href: "/no/artikler",
        description: "Nyheter og innsikt",
      },
    ],
  },
];

interface HeaderProps {
  theme?: "light" | "dark";
}

export function Header({ theme = "dark" }: HeaderProps) {
  const [openDropdown, setOpenDropdown] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpandedSection, setMobileExpandedSection] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const dropdownRefs = useRef<(HTMLDivElement | null)[]>([]);
  const prefersReducedMotion = useReducedMotion();
  const sheetId = useId();

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const shouldBeScrolled = latest > 40;
    if (shouldBeScrolled !== scrolled) {
      setScrolled(shouldBeScrolled);
    }
  });

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  // Close dropdown on Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  const handleMouseEnter = useCallback((index: number) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setOpenDropdown(index);
  }, []);

  const handleMouseLeave = useCallback(() => {
    closeTimeoutRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 200);
  }, []);

  const handleDropdownFocus = useCallback((index: number) => {
    setOpenDropdown(index);
  }, []);

  const toggleMobileSection = useCallback((index: number) => {
    setMobileExpandedSection((prev) => (prev === index ? null : index));
  }, []);

  const isDark = theme === "dark";

  // Computed classes based on scroll state
  const headerBg = scrolled
    ? isDark
      ? "bg-redwood/95 backdrop-blur-xl"
      : "bg-light/95 backdrop-blur-xl"
    : isDark
    ? "bg-redwood"
    : "bg-light";

  const headerBorder = scrolled
    ? isDark
      ? "border-b border-alabaster/10"
      : "border-b border-daintree/5"
    : "border-b border-transparent";

  const headerShadow = scrolled ? "shadow-lg" : "";

  const textColor = isDark ? "text-light" : "text-dark";

  return (
    <header
      className={cn(
        "fixed top-0 z-[var(--z-header)] w-full transition-all",
        prefersReducedMotion ? "duration-0" : "duration-300",
        headerBg,
        headerBorder,
        headerShadow,
        textColor
      )}
    >
      <div className="container-marketing">
        <div
          className={cn(
            "flex items-center justify-between transition-all",
            prefersReducedMotion ? "duration-0" : "duration-300",
            scrolled ? "h-16" : "h-[72px]"
          )}
        >
          {/* Logo */}
          <Link
            href="/no"
            aria-label="Volterra - Til forsiden"
            className="flex-shrink-0 focus-ring rounded-md"
          >
            <VolterraLogo
              height={scrolled ? "36px" : "44px"}
              width={scrolled ? "100px" : "120px"}
              className={cn(
                "transition-all",
                prefersReducedMotion ? "duration-0" : "duration-300"
              )}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-1"
            role="navigation"
            aria-label="Hovedmeny"
          >
            {navigation.map((item, index) => {
              const hasChildren = item.children && item.children.length > 0;
              const isOpen = openDropdown === index;

              return (
                <div
                  key={item.title}
                  ref={(el) => { dropdownRefs.current[index] = el; }}
                  className="relative"
                  onMouseEnter={() => hasChildren && handleMouseEnter(index)}
                  onMouseLeave={handleMouseLeave}
                >
                  {hasChildren ? (
                    <button
                      type="button"
                      className={cn(
                        "nav-link group",
                        isOpen && (isDark ? "bg-light/10" : "bg-dark/5")
                      )}
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      onClick={() => setOpenDropdown(isOpen ? null : index)}
                      onFocus={() => handleDropdownFocus(index)}
                    >
                      {item.title}
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 transition-transform",
                          prefersReducedMotion ? "duration-0" : "duration-200",
                          isOpen && "rotate-180"
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  ) : (
                    <Link href={item.href} className="nav-link">
                      {item.title}
                    </Link>
                  )}

                  {/* Desktop Dropdown */}
                  {hasChildren && (
                    <div
                      className={cn(
                        "absolute left-0 top-full pt-2 transition-all",
                        prefersReducedMotion ? "duration-0" : "duration-200",
                        isOpen
                          ? "opacity-100 visible translate-y-0"
                          : "opacity-0 invisible -translate-y-1 pointer-events-none"
                      )}
                      role="menu"
                      aria-orientation="vertical"
                    >
                      <div
                        className={cn(
                          "dropdown-menu min-w-[320px] border",
                          isDark
                            ? "!bg-redwood border-alabaster/10"
                            : "!bg-light border-daintree/5"
                        )}
                      >
                        <div className="py-1">
                          {item.children?.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className={cn(
                                "dropdown-item group",
                                isDark
                                  ? "!text-light hover:!text-dark hover:!bg-[#dce196]"
                                  : "!text-dark hover:!text-dark hover:!bg-[#dce196]"
                              )}
                              role="menuitem"
                              onClick={() => setOpenDropdown(null)}
                            >
                              <div className="flex-1 min-w-0">
                                <span className={cn(
                                  "block font-medium truncate",
                                  isDark ? "!text-light group-hover:!text-dark" : "!text-dark group-hover:!text-dark"
                                )}>
                                  {child.title}
                                </span>
                                {child.description && (
                                  <span
                                    className={cn(
                                      "block text-sm mt-0.5 truncate",
                                      isDark ? "!text-light/90 group-hover:!text-dark/80" : "!text-dark/80 group-hover:!text-dark/80"
                                    )}
                                  >
                                    {child.description}
                                  </span>
                                )}
                              </div>
                              <ChevronRight
                                className={cn(
                                  "h-4 w-4 flex-shrink-0 opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0",
                                  isDark ? "!text-light group-hover:!text-dark" : "!text-dark",
                                  prefersReducedMotion && "duration-0"
                                )}
                                aria-hidden="true"
                              />
                            </Link>
                          ))}
                        </div>

                        {item.featuredLink && (
                          <div
                            className={cn(
                              "mt-1 pt-2 border-t px-2 pb-2",
                              isDark ? "border-alabaster/10" : "border-daintree/10"
                            )}
                          >
                            <Link
                              href={item.featuredLink.href}
                              className={cn(
                                "flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg font-medium transition-all group",
                                isDark
                                  ? "!bg-sea/30 !text-light hover:!bg-sea/40"
                                  : "!bg-sea !text-light hover:!bg-sea/90"
                              )}
                              role="menuitem"
                              onClick={() => setOpenDropdown(null)}
                            >
                              <span className={isDark ? "!text-light" : "!text-light"}>
                                {item.featuredLink.title}
                              </span>
                              <ArrowRight
                                className={cn(
                                  "h-4 w-4 transition-transform group-hover:translate-x-0.5 !text-light",
                                  prefersReducedMotion && "duration-0"
                                )}
                                aria-hidden="true"
                              />
                            </Link>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {/* CTA Button */}
            <Link
              href="/no/kundeservice"
              className="ml-3 btn-marketing btn-marketing-primary"
            >
              Kundeservice
            </Link>
          </nav>

          {/* Mobile Menu Trigger */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <button
                type="button"
                aria-label={mobileOpen ? "Lukk meny" : "Åpne meny"}
                suppressHydrationWarning
                className={cn(
                  "min-tap-target flex items-center justify-center rounded-lg transition-colors focus-ring",
                  isDark ? "hover:bg-light/10" : "hover:bg-dark/5"
                )}
              >
                <Menu className="h-6 w-6" aria-hidden="true" />
              </button>
            </SheetTrigger>

            <SheetContent
              side="right"
              hideClose
              className={cn(
                "w-full sm:max-w-[400px] p-0 safe-top safe-bottom",
                isDark ? "bg-redwood text-light" : "bg-light text-dark"
              )}
            >
              <VisuallyHidden.Root>
                <SheetTitle>Navigasjonsmeny</SheetTitle>
              </VisuallyHidden.Root>

              {/* Mobile Header */}
              <div
                className={cn(
                  "flex items-center justify-between p-5 border-b",
                  isDark ? "border-alabaster/10" : "border-daintree/10"
                )}
              >
                <VolterraLogo height="36px" width="100px" />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Lukk meny"
                  className={cn(
                    "min-tap-target flex items-center justify-center rounded-lg transition-colors focus-ring",
                    isDark ? "hover:bg-light/10" : "hover:bg-dark/5"
                  )}
                >
                  <X className="h-6 w-6" aria-hidden="true" />
                </button>
              </div>

              {/* Mobile Navigation */}
              <nav className="flex-1 overflow-y-auto py-2" aria-label="Mobilmeny">
                {navigation.map((item, index) => {
                  const hasChildren = item.children && item.children.length > 0;
                  const isExpanded = mobileExpandedSection === index;

                  return (
                    <div
                      key={item.title}
                      className={cn(
                        "border-b",
                        isDark ? "border-alabaster/5" : "border-daintree/5"
                      )}
                    >
                      {hasChildren ? (
                        <>
                          <button
                            type="button"
                            onClick={() => toggleMobileSection(index)}
                            className={cn(
                              "w-full flex items-center justify-between px-5 py-4 text-left font-medium min-tap-target transition-colors",
                              isDark ? "hover:bg-light/5" : "hover:bg-dark/5"
                            )}
                            aria-expanded={isExpanded}
                          >
                            <span>{item.title}</span>
                            <ChevronDown
                              className={cn(
                                "h-5 w-5 transition-transform",
                                prefersReducedMotion ? "duration-0" : "duration-200",
                                isExpanded && "rotate-180"
                              )}
                              aria-hidden="true"
                            />
                          </button>

                          {/* Collapsible Children */}
                          <div
                            className={cn(
                              "overflow-hidden transition-all",
                              prefersReducedMotion ? "duration-0" : "duration-300",
                              isExpanded ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                            )}
                          >
                            <div className="pb-3 px-3">
                              {item.children?.map((child) => (
                                <Link
                                  key={child.href}
                                  href={child.href}
                                  onClick={() => setMobileOpen(false)}
                                  className={cn(
                                    "block px-4 py-3 rounded-lg min-tap-target transition-colors",
                                    isDark
                                      ? "text-light/70 hover:text-light hover:bg-light/5"
                                      : "text-dark/70 hover:text-dark hover:bg-dark/5"
                                  )}
                                >
                                  <span className="block font-medium">{child.title}</span>
                                  {child.description && (
                                    <span
                                      className={cn(
                                        "block text-sm mt-0.5",
                                        isDark ? "text-light/40" : "text-dark/40"
                                      )}
                                    >
                                      {child.description}
                                    </span>
                                  )}
                                </Link>
                              ))}

                              {item.featuredLink && (
                                <Link
                                  href={item.featuredLink.href}
                                  onClick={() => setMobileOpen(false)}
                                  className={cn(
                                    "flex items-center justify-between gap-3 mt-2 px-4 py-3 rounded-lg font-medium min-tap-target transition-colors",
                                    isDark
                                      ? "bg-sea/20 text-light hover:bg-sea/30"
                                      : "bg-sea/10 text-dark hover:bg-sea/20"
                                  )}
                                >
                                  <span>{item.featuredLink.title}</span>
                                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                </Link>
                              )}
                            </div>
                          </div>
                        </>
                      ) : (
                        <Link
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className={cn(
                            "block px-5 py-4 font-medium min-tap-target transition-colors",
                            isDark ? "hover:bg-light/5" : "hover:bg-dark/5"
                          )}
                        >
                          {item.title}
                        </Link>
                      )}
                    </div>
                  );
                })}

                {/* Mobile CTA */}
                <div className="p-5">
                  <Link
                    href="/no/kundeservice"
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center justify-center w-full py-4 rounded-xl font-semibold min-tap-target transition-all",
                      isDark
                        ? "bg-light text-dark hover:bg-light/90"
                        : "bg-sea text-light hover:bg-sea/90"
                    )}
                  >
                    Kundeservice
                  </Link>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
