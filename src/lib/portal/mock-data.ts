// Mock data for Customer Portal demonstration
// Simulates "Solsiden Borettslag" - a housing association in Tromsdalen, Tromsø

export interface Charger {
  id: string;
  name: string;
  serialNumber: string;
  type: "private" | "shared";
  status: "online" | "offline";
  location: string;
  power: number;
  lastUsed?: Date;
  lastSeen: Date;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface BoardMember {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "Styreleder" | "Nestleder" | "Styremedlem";
}

export interface Subscriber {
  id: string;
  name: string;
  email: string;
  unit: string;
  since: Date;
}

export interface OnboardingStep {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  date?: Date;
  completedAt?: Date;
}

export interface PriceChange {
  id: string;
  date: Date;
  previousSurcharge: number;
  newSurcharge: number;
  changedBy: string;
}

export interface Facility {
  id: string;
  name: string;
  address: string;
  contractSigned: Date;
  goLiveDate: Date;
  chargers: Charger[];
  energy: {
    monthlyKwh: number;
    co2SavedKg: number;
    utilizationPercent: number;
  };
  finance: {
    monthlyRevenue: number;
    monthlyCost: number;
    surchargeKrPerKwh: number;
    margin: number;
  };
  onboardingSteps: OnboardingStep[];
  boardMembers: BoardMember[];
  subscribers: Subscriber[];
  priceHistory: PriceChange[];
}

// Demo credentials shown on login page
export const demoCredentials = {
  email: "demo@solsiden.no",
  password: "demo123",
};

// Individual chargers with detailed data
// Coordinates are in Tromsdalen, Tromsø (Solsiden Borettslag)
const demoChargers: Charger[] = [
  // Garasje A - Indoor garage, 4 private chargers
  {
    id: "chr-001",
    name: "Parkering P01",
    serialNumber: "VLT-2024-00142",
    type: "private",
    status: "online",
    location: "Garasje A, plass 1",
    power: 7.4,
    lastUsed: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    lastSeen: new Date(),
    coordinates: { lat: 69.6489, lng: 19.0134 },
  },
  {
    id: "chr-002",
    name: "Parkering P02",
    serialNumber: "VLT-2024-00143",
    type: "private",
    status: "online",
    location: "Garasje A, plass 2",
    power: 7.4,
    lastUsed: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    lastSeen: new Date(),
    coordinates: { lat: 69.6489, lng: 19.0136 },
  },
  {
    id: "chr-003",
    name: "Parkering P03",
    serialNumber: "VLT-2024-00144",
    type: "private",
    status: "online",
    location: "Garasje A, plass 3",
    power: 7.4,
    lastUsed: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    lastSeen: new Date(),
    coordinates: { lat: 69.6489, lng: 19.0138 },
  },
  {
    id: "chr-004",
    name: "Parkering P04",
    serialNumber: "VLT-2024-00145",
    type: "private",
    status: "online",
    location: "Garasje A, plass 4",
    power: 7.4,
    lastUsed: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    lastSeen: new Date(),
    coordinates: { lat: 69.6489, lng: 19.014 },
  },
  // Garasje B - Indoor garage, 4 private chargers (one offline)
  {
    id: "chr-005",
    name: "Parkering P05",
    serialNumber: "VLT-2024-00146",
    type: "private",
    status: "online",
    location: "Garasje B, plass 1",
    power: 11,
    lastUsed: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    lastSeen: new Date(),
    coordinates: { lat: 69.6491, lng: 19.0142 },
  },
  {
    id: "chr-006",
    name: "Parkering P06",
    serialNumber: "VLT-2024-00147",
    type: "private",
    status: "online",
    location: "Garasje B, plass 2",
    power: 11,
    lastUsed: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    lastSeen: new Date(),
    coordinates: { lat: 69.6491, lng: 19.0144 },
  },
  {
    id: "chr-007",
    name: "Parkering P07",
    serialNumber: "VLT-2024-00148",
    type: "private",
    status: "online",
    location: "Garasje B, plass 3",
    power: 7.4,
    lastSeen: new Date(),
    coordinates: { lat: 69.6491, lng: 19.0146 },
  },
  {
    id: "chr-008",
    name: "Parkering P08",
    serialNumber: "VLT-2024-00149",
    type: "private",
    status: "offline",
    location: "Garasje B, plass 4",
    power: 7.4,
    lastSeen: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    coordinates: { lat: 69.6491, lng: 19.0148 },
  },
  // Outdoor shared chargers - Guest and visitor parking
  {
    id: "chr-009",
    name: "Gjesteparkering G01",
    serialNumber: "VLT-2024-00150",
    type: "shared",
    status: "online",
    location: "Utendørs, gjesteparkering",
    power: 22,
    lastUsed: new Date(),
    lastSeen: new Date(),
    coordinates: { lat: 69.6487, lng: 19.013 },
  },
  {
    id: "chr-010",
    name: "Gjesteparkering G02",
    serialNumber: "VLT-2024-00151",
    type: "shared",
    status: "online",
    location: "Utendørs, gjesteparkering",
    power: 22,
    lastUsed: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    lastSeen: new Date(),
    coordinates: { lat: 69.6487, lng: 19.0132 },
  },
  {
    id: "chr-011",
    name: "Besøksparkering B01",
    serialNumber: "VLT-2024-00152",
    type: "shared",
    status: "online",
    location: "Utendørs, besøksparkering",
    power: 22,
    lastUsed: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
    lastSeen: new Date(),
    coordinates: { lat: 69.6486, lng: 19.0126 },
  },
  {
    id: "chr-012",
    name: "Besøksparkering B02",
    serialNumber: "VLT-2024-00153",
    type: "shared",
    status: "online",
    location: "Utendørs, besøksparkering",
    power: 22,
    lastSeen: new Date(),
    coordinates: { lat: 69.6486, lng: 19.0128 },
  },
];

const demoBoardMembers: BoardMember[] = [
  {
    id: "bm-001",
    name: "Kari Nordmann",
    email: "kari.nordmann@gmail.com",
    phone: "912 34 567",
    role: "Styreleder",
  },
  {
    id: "bm-002",
    name: "Ola Hansen",
    email: "ola.hansen@outlook.com",
    phone: "923 45 678",
    role: "Nestleder",
  },
  {
    id: "bm-003",
    name: "Per Olsen",
    email: "per.olsen@hotmail.com",
    phone: "934 56 789",
    role: "Styremedlem",
  },
];

const demoSubscribers: Subscriber[] = [
  {
    id: "sub-001",
    name: "Erik Berg",
    email: "erik.berg@gmail.com",
    unit: "A101",
    since: new Date("2024-03-15"),
  },
  {
    id: "sub-002",
    name: "Maria Lie",
    email: "maria.lie@outlook.com",
    unit: "A102",
    since: new Date("2024-03-20"),
  },
  {
    id: "sub-003",
    name: "Jonas Vik",
    email: "jonas.vik@hotmail.com",
    unit: "A103",
    since: new Date("2024-04-01"),
  },
  {
    id: "sub-004",
    name: "Ingrid Moe",
    email: "ingrid.moe@gmail.com",
    unit: "A201",
    since: new Date("2024-04-10"),
  },
  {
    id: "sub-005",
    name: "Anders Dahl",
    email: "anders.dahl@yahoo.no",
    unit: "A202",
    since: new Date("2024-04-15"),
  },
  {
    id: "sub-006",
    name: "Sofie Holm",
    email: "sofie.holm@gmail.com",
    unit: "A203",
    since: new Date("2024-05-01"),
  },
  {
    id: "sub-007",
    name: "Lars Bakke",
    email: "lars.bakke@online.no",
    unit: "B101",
    since: new Date("2024-05-10"),
  },
  {
    id: "sub-008",
    name: "Hanne Lund",
    email: "hanne.lund@gmail.com",
    unit: "B102",
    since: new Date("2024-05-15"),
  },
  {
    id: "sub-009",
    name: "Thomas Strand",
    email: "thomas.strand@outlook.com",
    unit: "B201",
    since: new Date("2024-06-01"),
  },
  {
    id: "sub-010",
    name: "Kristin Aas",
    email: "kristin.aas@gmail.com",
    unit: "B202",
    since: new Date("2024-06-05"),
  },
  {
    id: "sub-011",
    name: "Morten Fjeld",
    email: "morten.fjeld@hotmail.com",
    unit: "B203",
    since: new Date("2024-06-10"),
  },
  {
    id: "sub-012",
    name: "Lise Haugen",
    email: "lise.haugen@gmail.com",
    unit: "C101",
    since: new Date("2024-06-15"),
  },
  {
    id: "sub-013",
    name: "Henrik Bråten",
    email: "henrik.braten@yahoo.no",
    unit: "C102",
    since: new Date("2024-07-01"),
  },
  {
    id: "sub-014",
    name: "Silje Vang",
    email: "silje.vang@gmail.com",
    unit: "C103",
    since: new Date("2024-07-05"),
  },
  {
    id: "sub-015",
    name: "Geir Solberg",
    email: "geir.solberg@outlook.com",
    unit: "C201",
    since: new Date("2024-07-10"),
  },
  {
    id: "sub-016",
    name: "Anne Berge",
    email: "anne.berge@gmail.com",
    unit: "C202",
    since: new Date("2024-07-15"),
  },
  {
    id: "sub-017",
    name: "Petter Rød",
    email: "petter.rod@hotmail.com",
    unit: "C203",
    since: new Date("2024-08-01"),
  },
  {
    id: "sub-018",
    name: "Camilla Eng",
    email: "camilla.eng@gmail.com",
    unit: "D101",
    since: new Date("2024-08-10"),
  },
  {
    id: "sub-019",
    name: "Ole Foss",
    email: "ole.foss@online.no",
    unit: "D102",
    since: new Date("2024-09-01"),
  },
  {
    id: "sub-020",
    name: "Nina Hagen",
    email: "nina.hagen@gmail.com",
    unit: "D103",
    since: new Date("2024-09-15"),
  },
  {
    id: "sub-021",
    name: "Rune Moen",
    email: "rune.moen@outlook.com",
    unit: "D201",
    since: new Date("2024-10-01"),
  },
  {
    id: "sub-022",
    name: "Ida Sæther",
    email: "ida.saether@gmail.com",
    unit: "D202",
    since: new Date("2024-10-15"),
  },
  {
    id: "sub-023",
    name: "Martin Knutsen",
    email: "martin.knutsen@yahoo.no",
    unit: "D203",
    since: new Date("2024-11-01"),
  },
  {
    id: "sub-024",
    name: "Tone Larsen",
    email: "tone.larsen@gmail.com",
    unit: "E101",
    since: new Date("2024-11-15"),
  },
];

const demoOnboardingSteps: OnboardingStep[] = [
  {
    id: "step-001",
    title: "Kontrakt signert",
    description: "Avtale mellom Solsiden Borettslag og Volterra er signert.",
    completed: true,
    completedAt: new Date("2024-01-15"),
  },
  {
    id: "step-002",
    title: "Teknisk befaring",
    description:
      "Befaring av elektrisk anlegg og parkeringsområder gjennomført.",
    completed: true,
    completedAt: new Date("2024-01-25"),
  },
  {
    id: "step-003",
    title: "Installasjon planlagt",
    description: "Dato for installasjon er avtalt med installatør.",
    completed: true,
    completedAt: new Date("2024-02-05"),
  },
  {
    id: "step-004",
    title: "Ladere installert",
    description: "Alle 12 ladepunkter er installert og testet.",
    completed: true,
    completedAt: new Date("2024-03-01"),
  },
  {
    id: "step-005",
    title: "System aktivert",
    description: "Ladeanlegget er live og beboere kan begynne å bruke det.",
    completed: true,
    completedAt: new Date("2024-03-10"),
  },
];

const demoPriceHistory: PriceChange[] = [
  {
    id: "pc-001",
    date: new Date("2024-03-10"),
    previousSurcharge: 0,
    newSurcharge: 0.75,
    changedBy: "Kari Nordmann",
  },
  {
    id: "pc-002",
    date: new Date("2024-06-01"),
    previousSurcharge: 0.75,
    newSurcharge: 0.8,
    changedBy: "Kari Nordmann",
  },
  {
    id: "pc-003",
    date: new Date("2024-09-15"),
    previousSurcharge: 0.8,
    newSurcharge: 0.85,
    changedBy: "Ola Hansen",
  },
];

// Main demo facility export
export const demoFacility: Facility = {
  id: "fac-001",
  name: "Solsiden Borettslag",
  address: "Solsiden Borettslag, 9020 Tromsdalen",
  contractSigned: new Date("2024-01-15"),
  goLiveDate: new Date("2024-03-10"),
  chargers: demoChargers,
  energy: {
    monthlyKwh: 2450,
    co2SavedKg: 490,
    utilizationPercent: 67,
  },
  finance: {
    monthlyRevenue: 15400,
    monthlyCost: 12200,
    surchargeKrPerKwh: 0.85,
    margin: 3200,
  },
  onboardingSteps: demoOnboardingSteps,
  boardMembers: demoBoardMembers,
  subscribers: demoSubscribers,
  priceHistory: demoPriceHistory,
};

// Helper functions for statistics
export function getChargerStats(chargers: Charger[]) {
  return {
    total: chargers.length,
    private: chargers.filter((c) => c.type === "private").length,
    shared: chargers.filter((c) => c.type === "shared").length,
    online: chargers.filter((c) => c.status === "online").length,
    offline: chargers.filter((c) => c.status === "offline").length,
  };
}

export function getOnboardingProgress(steps: OnboardingStep[]) {
  const completedCount = steps.filter((s) => s.completed).length;
  return {
    completed: completedCount,
    total: steps.length,
    percent: Math.round((completedCount / steps.length) * 100),
    currentStep: steps.find((s) => !s.completed) || null,
    isComplete: completedCount === steps.length,
  };
}
