"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import {
  demoDriverCredentials,
  demoDriverProfile,
  type DriverProfile,
  type Product,
} from "@/lib/driver-portal/mock-data";

const STORAGE_KEY = "driver_portal_auth";
const PROFILE_KEY = "driver_portal_profile";
const PROFILE_VERSION_KEY = "driver_portal_version";
// Increment this when driver profile structure changes to force refresh
const CURRENT_PROFILE_VERSION = 1;

interface AuthState {
  isLoading: boolean;
  isAuthenticated: boolean;
  user: {
    email: string;
    name: string;
    unit: string;
  } | null;
}

interface DriverPortalContextValue extends AuthState {
  profile: DriverProfile;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  updateProductStatus: (productId: string, status: Product["status"]) => void;
}

const DriverPortalContext = createContext<DriverPortalContextValue | null>(null);

export function useDriverPortalAuth() {
  const context = useContext(DriverPortalContext);
  if (!context) {
    throw new Error("useDriverPortalAuth must be used within DriverPortalAuthProvider");
  }
  return context;
}

// Non-throwing version for conditional rendering
export function useDriverPortalAuthSafe() {
  return useContext(DriverPortalContext);
}

interface DriverPortalAuthProviderProps {
  children: ReactNode;
}

export function DriverPortalAuthProvider({ children }: DriverPortalAuthProviderProps) {
  const [authState, setAuthState] = useState<AuthState>({
    isLoading: true,
    isAuthenticated: false,
    user: null,
  });

  const [profile, setProfile] = useState<DriverProfile>(demoDriverProfile);

  // Load auth state from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as Omit<AuthState, "isLoading">;
        setAuthState({ ...parsed, isLoading: false });
      } catch {
        localStorage.removeItem(STORAGE_KEY);
        setAuthState((prev) => ({ ...prev, isLoading: false }));
      }
    } else {
      setAuthState((prev) => ({ ...prev, isLoading: false }));
    }

    // Load profile state (with version check)
    const storedVersion = localStorage.getItem(PROFILE_VERSION_KEY);
    const storedProfile = localStorage.getItem(PROFILE_KEY);

    // If version mismatch or no version, use fresh demo data
    if (storedVersion !== String(CURRENT_PROFILE_VERSION)) {
      localStorage.removeItem(PROFILE_KEY);
      localStorage.setItem(
        PROFILE_VERSION_KEY,
        String(CURRENT_PROFILE_VERSION),
      );
      // profile already initialized to demoDriverProfile
    } else if (storedProfile) {
      try {
        const parsed = JSON.parse(storedProfile, (key, value) => {
          // Restore Date objects
          if (
            key === "date" ||
            key === "since" ||
            key === "completedAt" ||
            key === "dueDate"
          ) {
            return new Date(value);
          }
          return value;
        }) as DriverProfile;
        setProfile(parsed);
      } catch {
        localStorage.removeItem(PROFILE_KEY);
      }
    }
  }, []);

  // Persist auth state changes
  useEffect(() => {
    if (authState.isAuthenticated) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(authState));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [authState]);

  // Persist profile changes
  useEffect(() => {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  }, [profile]);

  const login = useCallback((email: string, password: string): boolean => {
    // Check demo credentials
    if (
      email === demoDriverCredentials.email &&
      password === demoDriverCredentials.password
    ) {
      setAuthState({
        isLoading: false,
        isAuthenticated: true,
        user: {
          email: demoDriverCredentials.email,
          name: demoDriverProfile.name,
          unit: demoDriverProfile.unit,
        },
      });
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setAuthState({
      isLoading: false,
      isAuthenticated: false,
      user: null,
    });
    // Reset profile to demo data
    setProfile(demoDriverProfile);
    localStorage.removeItem(PROFILE_KEY);
  }, []);

  const updateProductStatus = useCallback(
    (productId: string, status: Product["status"]) => {
      setProfile((prev) => ({
        ...prev,
        products: prev.products.map((product) =>
          product.id === productId ? { ...product, status } : product
        ),
      }));
    },
    [],
  );

  return (
    <DriverPortalContext.Provider
      value={{
        ...authState,
        profile,
        login,
        logout,
        updateProductStatus,
      }}
    >
      {children}
    </DriverPortalContext.Provider>
  );
}
