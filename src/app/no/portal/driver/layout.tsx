"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter, usePathname } from "next/navigation";
import {
  DriverPortalAuthProvider,
  useDriverPortalAuthSafe,
} from "@/components/driver-portal/DriverPortalAuthContext";
import { DriverPortalLayout } from "@/components/driver-portal/DriverPortalLayout";

interface DriverPortalRouteLayoutProps {
  children: ReactNode;
}

function DriverPortalAuthGuard({ children }: DriverPortalRouteLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();
  const auth = useDriverPortalAuthSafe();

  useEffect(() => {
    // Skip auth check for login page
    if (pathname === "/no/portal/driver") {
      return;
    }

    // Wait for auth to finish loading before redirecting
    if (auth && !auth.isLoading && !auth.isAuthenticated) {
      router.push("/no/portal/driver");
    }
  }, [auth, pathname, router]);

  // Login page - no layout wrapper
  if (pathname === "/no/portal/driver") {
    return <>{children}</>;
  }

  // Wait for auth to load
  if (!auth || auth.isLoading) {
    return (
      <div className="min-h-screen bg-snow flex items-center justify-center">
        <div className="animate-pulse text-gallery">Loading...</div>
      </div>
    );
  }

  // Not authenticated - show loading while redirecting
  if (!auth.isAuthenticated) {
    return (
      <div className="min-h-screen bg-snow flex items-center justify-center">
        <div className="animate-pulse text-gallery">Redirecting...</div>
      </div>
    );
  }

  // Authenticated - show driver portal layout
  return <DriverPortalLayout>{children}</DriverPortalLayout>;
}

export default function DriverPortalRootLayout({ children }: DriverPortalRouteLayoutProps) {
  return (
    <DriverPortalAuthProvider>
      <DriverPortalAuthGuard>{children}</DriverPortalAuthGuard>
    </DriverPortalAuthProvider>
  );
}
