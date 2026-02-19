// Mock data for Driver Portal demonstration
// Simulates an EV driver's view of their charging services and subscriptions

export interface Product {
  id: string;
  name: string;
  type: "charger" | "subscription" | "addon";
  status: "active" | "pending" | "inactive";
  price: number;
  billingCycle?: "monthly" | "yearly" | "one-time";
  description: string;
  since?: Date;
}

export interface BillingRecord {
  id: string;
  date: Date;
  amount: number;
  description: string;
  status: "paid" | "pending" | "overdue";
  invoiceUrl?: string;
}

export interface ChargingSession {
  id: string;
  date: Date;
  duration: number; // minutes
  energy: number; // kWh
  cost: number;
  chargerName: string;
  location: string;
}

export interface OnboardingStep {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  completedAt?: Date;
  dueDate?: Date;
}

export interface SupportArticle {
  id: string;
  title: string;
  category: "getting-started" | "billing" | "technical" | "general";
  url: string;
}

export interface DriverProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  unit: string;
  housingAssociation: string;
  since: Date;
  products: Product[];
  billing: BillingRecord[];
  recentSessions: ChargingSession[];
  onboardingSteps: OnboardingStep[];
  supportArticles: SupportArticle[];
  stats: {
    totalSessions: number;
    totalEnergy: number; // kWh
    totalCost: number;
    co2Saved: number; // kg
    averageSessionDuration: number; // minutes
  };
}

// Demo credentials
export const demoDriverCredentials = {
  email: "driver@solsiden.no",
  password: "driver123",
};

// Mock products for a driver
const demoProducts: Product[] = [
  {
    id: "prod-001",
    name: "Private Charger - Easee Home 7.4kW",
    type: "charger",
    status: "active",
    price: 12990,
    billingCycle: "one-time",
    description: "Your private charging station at parking spot P01",
    since: new Date("2024-03-15"),
  },
  {
    id: "prod-002",
    name: "Standard Charging Subscription",
    type: "subscription",
    status: "active",
    price: 299,
    billingCycle: "monthly",
    description: "Unlimited charging with transparent energy pricing",
    since: new Date("2024-03-15"),
  },
  {
    id: "prod-003",
    name: "Premium Support Package",
    type: "addon",
    status: "active",
    price: 99,
    billingCycle: "monthly",
    description: "Priority support and advanced charging analytics",
    since: new Date("2024-06-01"),
  },
];

// Mock billing records
const demoBilling: BillingRecord[] = [
  {
    id: "inv-001",
    date: new Date("2026-01-01"),
    amount: 398,
    description: "January 2026 - Subscription + Support",
    status: "paid",
    invoiceUrl: "#",
  },
  {
    id: "inv-002",
    date: new Date("2025-12-01"),
    amount: 523,
    description: "December 2025 - Subscription + Energy (245 kWh)",
    status: "paid",
    invoiceUrl: "#",
  },
  {
    id: "inv-003",
    date: new Date("2025-11-01"),
    amount: 467,
    description: "November 2025 - Subscription + Energy (198 kWh)",
    status: "paid",
    invoiceUrl: "#",
  },
  {
    id: "inv-004",
    date: new Date("2025-10-01"),
    amount: 612,
    description: "October 2025 - Subscription + Energy (312 kWh)",
    status: "paid",
    invoiceUrl: "#",
  },
  {
    id: "inv-005",
    date: new Date("2024-03-15"),
    amount: 12990,
    description: "Charger purchase - Easee Home 7.4kW",
    status: "paid",
    invoiceUrl: "#",
  },
];

// Mock charging sessions
const demoSessions: ChargingSession[] = [
  {
    id: "ses-001",
    date: new Date("2026-01-18"),
    duration: 180,
    energy: 42.5,
    cost: 89.25,
    chargerName: "Parkering P01",
    location: "Garasje A",
  },
  {
    id: "ses-002",
    date: new Date("2026-01-15"),
    duration: 210,
    energy: 48.3,
    cost: 101.43,
    chargerName: "Parkering P01",
    location: "Garasje A",
  },
  {
    id: "ses-003",
    date: new Date("2026-01-12"),
    duration: 165,
    energy: 38.7,
    cost: 81.27,
    chargerName: "Parkering P01",
    location: "Garasje A",
  },
  {
    id: "ses-004",
    date: new Date("2026-01-09"),
    duration: 195,
    energy: 45.2,
    cost: 94.92,
    chargerName: "Parkering P01",
    location: "Garasje A",
  },
  {
    id: "ses-005",
    date: new Date("2026-01-06"),
    duration: 172,
    energy: 40.1,
    cost: 84.21,
    chargerName: "Parkering P01",
    location: "Garasje A",
  },
];

// Mock onboarding steps
const demoOnboardingSteps: OnboardingStep[] = [
  {
    id: "step-001",
    title: "Account created",
    description: "Your driver account has been successfully created",
    completed: true,
    completedAt: new Date("2024-03-10"),
  },
  {
    id: "step-002",
    title: "Charger ordered",
    description: "Easee Home 7.4kW charger purchased",
    completed: true,
    completedAt: new Date("2024-03-10"),
  },
  {
    id: "step-003",
    title: "Installation scheduled",
    description: "Installer contacted and date confirmed",
    completed: true,
    completedAt: new Date("2024-03-12"),
  },
  {
    id: "step-004",
    title: "Charger installed",
    description: "Charger installed at your parking spot",
    completed: true,
    completedAt: new Date("2024-03-15"),
  },
  {
    id: "step-005",
    title: "Subscription activated",
    description: "Charging subscription is now active",
    completed: true,
    completedAt: new Date("2024-03-15"),
  },
];

// Mock support articles
const demoSupportArticles: SupportArticle[] = [
  {
    id: "art-001",
    title: "How to start a charging session",
    category: "getting-started",
    url: "#",
  },
  {
    id: "art-002",
    title: "Understanding your monthly bill",
    category: "billing",
    url: "#",
  },
  {
    id: "art-003",
    title: "Troubleshooting charging issues",
    category: "technical",
    url: "#",
  },
  {
    id: "art-004",
    title: "How to upgrade your subscription",
    category: "general",
    url: "#",
  },
  {
    id: "art-005",
    title: "Managing payment methods",
    category: "billing",
    url: "#",
  },
  {
    id: "art-006",
    title: "Using shared charging stations",
    category: "getting-started",
    url: "#",
  },
];

// Main demo driver profile export
export const demoDriverProfile: DriverProfile = {
  id: "drv-001",
  name: "Erik Berg",
  email: demoDriverCredentials.email,
  phone: "+47 912 34 567",
  unit: "A101",
  housingAssociation: "Solsiden Borettslag",
  since: new Date("2024-03-15"),
  products: demoProducts,
  billing: demoBilling,
  recentSessions: demoSessions,
  onboardingSteps: demoOnboardingSteps,
  supportArticles: demoSupportArticles,
  stats: {
    totalSessions: 287,
    totalEnergy: 12450, // kWh
    totalCost: 26145,
    co2Saved: 2490, // kg
    averageSessionDuration: 185, // minutes
  },
};

// Helper functions
export function getActiveProducts(products: Product[]) {
  return products.filter((p) => p.status === "active");
}

export function getMonthlyRecurringCost(products: Product[]) {
  return products
    .filter((p) => p.status === "active" && p.billingCycle === "monthly")
    .reduce((sum, p) => sum + p.price, 0);
}

export function getRecentBilling(billing: BillingRecord[], limit = 5) {
  return billing.slice(0, limit);
}

export function getOnboardingProgress(steps: OnboardingStep[]) {
  const completed = steps.filter((s) => s.completed).length;
  return {
    completed,
    total: steps.length,
    percent: Math.round((completed / steps.length) * 100),
    isComplete: completed === steps.length,
  };
}
