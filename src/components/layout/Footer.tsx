"use client";

import Link from "next/link";
import { useState } from "react";
import { VolterraLogo } from "@/components/icons/VolterraLogo";
import {
  ArrowUp,
  Instagram,
  Linkedin,
  Facebook,
  ArrowRight,
  Loader2,
  CheckCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface FooterProps {
  theme?: "light" | "dark";
}

const footerLinks = {
  contact: {
    title: "Kontakt",
    items: [
      {
        label: "post@volterra.example.com",
        href: "mailto:post@volterra.example.com",
        type: "email",
      },
      {
        label: "123 Example Street, City",
        href: "#",
        type: "address",
      },
    ],
  },
  company: {
    title: "Selskapet",
    items: [
      { label: "Om oss", href: "/no/om-oss" },
      { label: "Jobb hos oss", href: "https://career.volterra.example.com/" },
      { label: "Aktuelt", href: "/no/artikler" },
      { label: "Kundeservice", href: "/no/kundeservice" },
    ],
  },
  legal: [
    { label: "Personvern", href: "/no/personvernerklaring" },
    { label: "Åpenhetsloven", href: "/no/rapportering-etter-apenhetsloven" },
  ],
};

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Instagram, href: "#", label: "Instagram" },
];

export function Footer({ theme = "dark" }: FooterProps) {
  const isDark = theme === "dark";
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || isSubmitting) return;

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, consent: true }),
      });
      if (response.ok) {
        setIsSubmitted(true);
        setEmail("");
      }
    } catch {
      // Handle error silently
    } finally {
      setIsSubmitting(false);
    }
  };

  const bgClass = isDark ? "bg-redwood" : "bg-light";
  const textClass = isDark ? "text-light" : "text-dark";
  const mutedClass = isDark ? "text-light/60" : "text-dark/60";
  const borderClass = isDark ? "border-alabaster/10" : "border-daintree/10";
  const hoverClass = isDark ? "hover:text-light" : "hover:text-dark";
  const surfaceClass = isDark ? "bg-light/5" : "bg-dark/5";
  const surfaceHoverClass = isDark ? "hover:bg-light/10" : "hover:bg-dark/10";

  return (
    <footer className={cn("relative overflow-hidden", bgClass, textClass)}>
      {/* Decorative Top Border */}
      <div
        className={cn(
          "absolute top-0 left-0 right-0 h-px",
          isDark
            ? "bg-gradient-to-r from-transparent via-alabaster/20 to-transparent"
            : "bg-gradient-to-r from-transparent via-daintree/10 to-transparent",
        )}
        aria-hidden="true"
      />

      {/* Decorative Watermark */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 select-none pointer-events-none opacity-[0.02]"
        aria-hidden="true"
      >
        <span className="text-[20vw] md:text-[15vw] font-bold leading-none tracking-tighter whitespace-nowrap">
          VOLTERRA
        </span>
      </div>

      <div className="container-marketing relative z-10 section-padding">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              href="/no"
              className="inline-block mb-6 focus-ring rounded-md"
              aria-label="Volterra - Til forsiden"
            >
              <VolterraLogo height="48px" width="130px" />
            </Link>

            <p
              className={cn(
                "text-lg lg:text-xl leading-relaxed mb-8 max-w-sm",
                mutedClass,
              )}
            >
              Vi jobber for en fornybar og fullelektrisk fremtid ved å gjøre
              lading enkelt for alle.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className={cn(
                    "min-tap-target flex items-center justify-center w-11 h-11 rounded-full transition-all focus-ring",
                    surfaceClass,
                    surfaceHoverClass,
                    mutedClass,
                    hoverClass,
                  )}
                >
                  <social.icon size={20} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-10 lg:gap-8">
            {/* Contact Column */}
            <div>
              <h4 className="font-semibold text-lg mb-5">
                {footerLinks.contact.title}
              </h4>
              <ul className="space-y-4">
                {footerLinks.contact.items.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      target={item.type === "address" ? "_blank" : undefined}
                      rel={
                        item.type === "address"
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className={cn(
                        "block text-base leading-relaxed transition-colors focus-ring rounded-sm",
                        mutedClass,
                        hoverClass,
                      )}
                    >
                      {item.type === "address" ? (
                        <>
                          123 Example Street,
                          <br />
                          City
                        </>
                      ) : (
                        item.label
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Column */}
            <div>
              <h4 className="font-semibold text-lg mb-5">
                {footerLinks.company.title}
              </h4>
              <ul className="space-y-4">
                {footerLinks.company.items.map((item) => (
                  <li key={item.href}>
                    {item.href.startsWith("http") ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          "text-base transition-colors focus-ring rounded-sm",
                          mutedClass,
                          hoverClass,
                        )}
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className={cn(
                          "text-base transition-colors focus-ring rounded-sm",
                          mutedClass,
                          hoverClass,
                        )}
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter Column */}
            <div>
              <h4 className="font-semibold text-lg mb-5">Nyhetsbrev</h4>
              <p className={cn("text-base mb-4", mutedClass)}>
                Få siste nytt og oppdateringer rett i innboksen.
              </p>

              {isSubmitted ? (
                <div
                  className={cn(
                    "flex items-center gap-3 p-4 rounded-xl",
                    isDark ? "bg-sea/20" : "bg-sea/10",
                  )}
                >
                  <CheckCircle
                    className="h-5 w-5 text-sea flex-shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-medium">
                    Takk for påmeldingen!
                  </span>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                  <div className="relative">
                    <input
                      type="email"
                      name="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      placeholder="Din e-postadresse"
                      className={cn(
                        "w-full px-4 py-3 rounded-xl text-base transition-all focus:outline-none focus:ring-2",
                        isDark
                          ? "bg-light/10 border border-alabaster/10 focus:ring-sea text-light placeholder:text-light/40"
                          : "bg-dark/5 border border-daintree/10 focus:ring-sea text-dark placeholder:text-dark/40",
                      )}
                      aria-label="E-postadresse for nyhetsbrev"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={cn(
                      "w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-base font-semibold transition-all min-tap-target focus-ring",
                      isDark
                        ? "bg-light text-dark hover:bg-light/90 disabled:bg-light/50"
                        : "bg-sea text-light hover:bg-sea/90 disabled:bg-sea/50",
                    )}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2
                          className="h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
                        <span>Sender...</span>
                      </>
                    ) : (
                      <>
                        <span>Meld meg på</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className={cn(
            "pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4",
            borderClass,
          )}
        >
          <div
            className={cn(
              "flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-2 text-sm",
              mutedClass,
            )}
          >
            <span>© {new Date().getFullYear()} Volterra AS</span>
            {footerLinks.legal.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "transition-colors focus-ring rounded-sm",
                  hoverClass,
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <a
            href="#top"
            className={cn(
              "flex items-center gap-2 text-sm transition-colors group focus-ring rounded-md",
              mutedClass,
              hoverClass,
            )}
          >
            <span>Til toppen</span>
            <div
              className={cn(
                "flex items-center justify-center w-8 h-8 rounded-full transition-all group-hover:-translate-y-0.5",
                surfaceClass,
                surfaceHoverClass,
              )}
            >
              <ArrowUp size={14} aria-hidden="true" />
            </div>
          </a>
        </div>
      </div>
    </footer>
  );
}
