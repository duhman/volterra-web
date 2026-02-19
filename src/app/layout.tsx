import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { aeonikPro } from "./fonts";
import "./globals.css";
import { PostHogProvider } from "@/lib/analytics/PostHogProvider";
import { PageviewTracking } from "@/lib/analytics/PageviewTracking";
import { ConsentBanner } from "@/components/analytics/ConsentBanner";

export const metadata: Metadata = {
  title: {
    default: "Volterra | Elbillading i borettslag og sameie",
    template: "%s | Volterra",
  },
  description: "Vår løsning krever minimal involvering fra styret. Vi hjelper deg med både installasjon og administrasjon av ladeanlegget. Over 1800 ladeanlegg og 190 000 parkeringsplasser.",
  keywords: ["elbillading", "borettslag", "sameie", "ladestasjon", "elbil", "lading", "Volterra", "Norge"],
  authors: [{ name: "Volterra AS" }],
  creator: "Volterra AS",
  publisher: "Volterra AS",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://volterra.example.com"),
  alternates: {
    canonical: "/no",
    languages: {
      "no-NO": "/no",
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    title: "Volterra | Elbillading i borettslag og sameie",
    description: "Vår løsning krever minimal involvering fra styret. Vi hjelper deg med både installasjon og administrasjon av ladeanlegget.",
    url: "https://volterra.example.com/no",
    siteName: "Volterra",
    locale: "no_NO",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Volterra - Elbillading i borettslag og sameie",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Volterra | Elbillading i borettslag og sameie",
    description: "Vår løsning krever minimal involvering fra styret. Vi hjelper deg med både installasjon og administrasjon av ladeanlegget.",
    images: ["/twitter-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#2d1a2e" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
  // Accept params as Promise but don't use it (Next.js 16 requirement)
  params?: Promise<Record<string, never>>;
}>) {
  return (
    <html lang="no" className="scroll-smooth">
      <head>
        {/* Preconnect to external domains for performance */}
        <link rel="preconnect" href="https://cdn.sanity.io" />
        <link rel="dns-prefetch" href="https://cdn.sanity.io" />
      </head>
      <body className={`${aeonikPro.variable} antialiased min-h-screen flex flex-col font-sans`}>
        <div id="top" />
        <PostHogProvider>
          <Suspense fallback={null}>
            <PageviewTracking />
          </Suspense>
          {children}
          <ConsentBanner />
        </PostHogProvider>
      </body>
    </html>
  );
}
