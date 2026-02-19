"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter, usePathname } from "next/navigation";
import {
  PortalAuthProvider,
  usePortalAuthSafe,
} from "@/components/portal/PortalAuthContext";
import { PortalLayout } from "@/components/portal/PortalLayout";

interface PortalRouteLayoutProps {
  children: ReactNode;
  // Accept params as Promise but don't use it (Next.js 16 requirement)
  params?: Promise<Record<string, never>>;
}

function PortalAuthGuard({ children }: PortalRouteLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();
  const auth = usePortalAuthSafe();

  // Check if this is a driver portal route (handled by its own layout)
  const isDriverPortalRoute = pathname?.startsWith("/no/portal/driver");

  useEffect(() => {
    // Skip auth check for driver portal routes (they have their own guard)
    if (isDriverPortalRoute) {
      return;
    }

    // Skip auth check for customer portal login page
    if (pathname === "/no/portal") {
      return;
    }

    // Wait for auth to finish loading before redirecting
    if (auth && !auth.isLoading && !auth.isAuthenticated) {
      router.push("/no/portal");
    }
  }, [auth, pathname, router, isDriverPortalRoute]);

  // Driver portal routes - pass through without wrapping
  if (isDriverPortalRoute) {
    return <>{children}</>;
  }

  // Customer portal login page - no layout wrapper
  if (pathname === "/no/portal") {
    return <>{children}</>;
  }

  // Wait for auth to load
  if (!auth || auth.isLoading) {
    return (
      <div className="min-h-screen bg-snow flex items-center justify-center">
        <div className="animate-pulse text-gallery">Laster...</div>
      </div>
    );
  }

  // Not authenticated - show loading while redirecting
  if (!auth.isAuthenticated) {
    return (
      <div className="min-h-screen bg-snow flex items-center justify-center">
        <div className="animate-pulse text-gallery">Omdirigerer...</div>
      </div>
    );
  }

  // Authenticated - show customer portal layout
  return <PortalLayout>{children}</PortalLayout>;
}

export default function PortalRootLayout({ children }: PortalRouteLayoutProps) {
  return (
    <PortalAuthProvider>
      <PortalAuthGuard>{children}</PortalAuthGuard>
    </PortalAuthProvider>
  );
}
