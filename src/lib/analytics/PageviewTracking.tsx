"use client";
import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import posthog from "posthog-js";
import { usePostHogConsent } from "./PostHogProvider";

// Routes to exclude from tracking
const EXCLUDED_ROUTE_PREFIXES = ["/no/portal", "/no/tools"];

// Route-based conversion events (no PII captured)
const CONVERSION_ROUTES: Record<string, string> = {
  "/no/kontaktskjema/takk": "contact_submit_success",
  "/no/kontaktskjema/feil": "contact_submit_error",
  "/no/nyhetsbrev/takk": "newsletter_signup_success",
  "/no/nyhetsbrev/feil": "newsletter_signup_error",
};

export function PageviewTracking() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { hasConsent, initialized } = usePostHogConsent();
  const lastTrackedUrl = useRef<string | null>(null);
  const lastPathname = useRef<string | null>(null);

  // Capture pageleave on route change or page unload
  useEffect(() => {
    if (!initialized || !hasConsent || typeof window === "undefined") return;

    const capturePageLeave = () => {
      if (lastPathname.current) {
        posthog.capture(
          "$pageleave",
          {
            $prev_pageview_pathname: lastPathname.current,
          },
          { transport: "sendBeacon" }
        );
      }
    };

    // Capture pageleave when pathname changes (route navigation)
    if (lastPathname.current && lastPathname.current !== pathname) {
      capturePageLeave();
    }

    // Capture pageleave on pagehide/unload (browser navigation away)
    const event = "onpagehide" in window ? "pagehide" : "unload";
    window.addEventListener(event, capturePageLeave);

    return () => {
      window.removeEventListener(event, capturePageLeave);
    };
  }, [pathname, hasConsent, initialized]);

  // Capture pageview
  useEffect(() => {
    if (!pathname || typeof window === "undefined" || !initialized || !hasConsent) {
      return;
    }

    // Skip tracking for excluded routes
    if (EXCLUDED_ROUTE_PREFIXES.some((prefix) => pathname.startsWith(prefix))) {
      return;
    }

    // Build absolute URL
    const query = searchParams?.toString();
    const absoluteUrl =
      window.location.origin + pathname + (query ? `?${query}` : "");

    // Avoid duplicate pageview for same URL (e.g. re-renders)
    if (lastTrackedUrl.current === absoluteUrl) return;
    lastTrackedUrl.current = absoluteUrl;
    lastPathname.current = pathname;

    // Capture pageview
    posthog.capture("$pageview", {
      $current_url: absoluteUrl,
      $pathname: pathname,
    });

    // Capture conversion event if on a thank-you/error page
    const conversionEvent = CONVERSION_ROUTES[pathname];
    if (conversionEvent) {
      posthog.capture(conversionEvent, {
        $current_url: absoluteUrl,
      });
    }
  }, [pathname, searchParams, hasConsent, initialized]);

  return null;
}
