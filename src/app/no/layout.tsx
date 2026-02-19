"use client";

import { usePathname } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import ContactWidget from "@/components/contact/ContactWidget";

export default function NorwegianLayout({
  children,
}: {
  children: React.ReactNode;
  // Accept params as Promise but don't use it (Next.js 16 requirement)
  params?: Promise<Record<string, never>>;
}) {
  const pathname = usePathname();

  // Only authenticated portal pages skip website chrome
  // Login page (/no/portal) shows the website header/footer
  const isAuthenticatedPortalPage = pathname?.startsWith("/no/portal/");

  if (isAuthenticatedPortalPage) {
    return <>{children}</>;
  }

  return (
    <>
      {/* Skip to content link for accessibility */}
      <a href="#main-content" className="skip-to-content">
        Hopp til hovedinnhold
      </a>

      <Header theme="dark" />
      {/* Spacer for fixed header - matches header height */}
      <div className="h-[72px]" aria-hidden="true" />
      <main id="main-content" tabIndex={-1} className="flex-1">
        {children}
      </main>
      <Footer theme="dark" />
      <ContactWidget />
    </>
  );
}
