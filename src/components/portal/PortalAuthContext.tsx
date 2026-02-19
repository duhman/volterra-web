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
  demoCredentials,
  demoFacility,
  type Facility,
  type Charger,
  type BoardMember,
} from "@/lib/portal/mock-data";

const STORAGE_KEY = "portal_auth";
const FACILITY_KEY = "portal_facility";
const FACILITY_VERSION_KEY = "portal_facility_version";
// Increment this when mock data structure changes to force refresh
const CURRENT_FACILITY_VERSION = 2;

interface AuthState {
  isLoading: boolean;
  isAuthenticated: boolean;
  user: {
    email: string;
    name: string;
    role: string;
  } | null;
}

interface PortalContextValue extends AuthState {
  facility: Facility;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  updateChargerStatus: (chargerId: string, status: Charger["status"]) => void;
  updateSurcharge: (newSurcharge: number) => void;
  updateBoardMember: (memberId: string, updates: Partial<BoardMember>) => void;
  updateOnboardingStep: (stepId: string, completed: boolean) => void;
}

const PortalContext = createContext<PortalContextValue | null>(null);

export function usePortalAuth() {
  const context = useContext(PortalContext);
  if (!context) {
    throw new Error("usePortalAuth must be used within PortalAuthProvider");
  }
  return context;
}

// Non-throwing version for conditional rendering
export function usePortalAuthSafe() {
  return useContext(PortalContext);
}

interface PortalAuthProviderProps {
  children: ReactNode;
}

export function PortalAuthProvider({ children }: PortalAuthProviderProps) {
  const [authState, setAuthState] = useState<AuthState>({
    isLoading: true,
    isAuthenticated: false,
    user: null,
  });

  const [facility, setFacility] = useState<Facility>(demoFacility);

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

    // Load facility state (with version check)
    const storedVersion = localStorage.getItem(FACILITY_VERSION_KEY);
    const storedFacility = localStorage.getItem(FACILITY_KEY);

    // If version mismatch or no version, use fresh demo data
    if (storedVersion !== String(CURRENT_FACILITY_VERSION)) {
      localStorage.removeItem(FACILITY_KEY);
      localStorage.setItem(
        FACILITY_VERSION_KEY,
        String(CURRENT_FACILITY_VERSION),
      );
      // facility already initialized to demoFacility
    } else if (storedFacility) {
      try {
        const parsed = JSON.parse(storedFacility, (key, value) => {
          // Restore Date objects
          if (
            key === "lastSeen" ||
            key === "since" ||
            key === "date" ||
            key === "completedAt" ||
            key === "expectedDate" ||
            key === "contractSigned" ||
            key === "goLiveDate"
          ) {
            return new Date(value);
          }
          return value;
        }) as Facility;
        setFacility(parsed);
      } catch {
        localStorage.removeItem(FACILITY_KEY);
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

  // Persist facility changes
  useEffect(() => {
    localStorage.setItem(FACILITY_KEY, JSON.stringify(facility));
  }, [facility]);

  const login = useCallback((email: string, password: string): boolean => {
    // Check demo credentials
    if (
      email === demoCredentials.email &&
      password === demoCredentials.password
    ) {
      setAuthState({
        isLoading: false,
        isAuthenticated: true,
        user: {
          email: demoCredentials.email,
          name: "Kari Nordmann",
          role: "Styreleder",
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
    // Reset facility to demo data
    setFacility(demoFacility);
    localStorage.removeItem(FACILITY_KEY);
  }, []);

  const updateChargerStatus = useCallback(
    (chargerId: string, status: Charger["status"]) => {
      setFacility((prev) => ({
        ...prev,
        chargers: prev.chargers.map((charger) =>
          charger.id === chargerId
            ? { ...charger, status, lastSeen: new Date() }
            : charger,
        ),
      }));
    },
    [],
  );

  const updateSurcharge = useCallback(
    (newSurcharge: number) => {
      setFacility((prev) => {
        const previousSurcharge = prev.finance.surchargeKrPerKwh;
        return {
          ...prev,
          finance: {
            ...prev.finance,
            surchargeKrPerKwh: newSurcharge,
          },
          priceHistory: [
            ...prev.priceHistory,
            {
              id: `pc-${Date.now()}`,
              date: new Date(),
              previousSurcharge,
              newSurcharge,
              changedBy: authState.user?.name || "Unknown",
            },
          ],
        };
      });
    },
    [authState.user?.name],
  );

  const updateBoardMember = useCallback(
    (memberId: string, updates: Partial<BoardMember>) => {
      setFacility((prev) => ({
        ...prev,
        boardMembers: prev.boardMembers.map((member) =>
          member.id === memberId ? { ...member, ...updates } : member,
        ),
      }));
    },
    [],
  );

  const updateOnboardingStep = useCallback(
    (stepId: string, completed: boolean) => {
      setFacility((prev) => ({
        ...prev,
        onboardingSteps: prev.onboardingSteps.map((step) =>
          step.id === stepId
            ? {
                ...step,
                completed,
                completedAt: completed ? new Date() : undefined,
              }
            : step,
        ),
      }));
    },
    [],
  );

  return (
    <PortalContext.Provider
      value={{
        ...authState,
        facility,
        login,
        logout,
        updateChargerStatus,
        updateSurcharge,
        updateBoardMember,
        updateOnboardingStep,
      }}
    >
      {children}
    </PortalContext.Provider>
  );
}
