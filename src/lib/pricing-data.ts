/**
 * Pricing Data for EV Charging Cost Calculator
 * 
 * This file contains market-specific pricing data for Volterra home charging
 * vs. public charging stations. Prices should be updated periodically
 * to reflect current market rates.
 * 
 * Last updated: December 2024
 * Sources:
 * - Volterra official websites (volterra.example.com/no, /se, /de, /dk)
 * - Recharge public charging network (rechargeinfra.com)
 * - Mer public charging network (mer.eco)
 */

export type Country = 'NO' | 'SE' | 'DE' | 'DK';

export interface CountryConfig {
  code: Country;
  name: string;
  currency: string;
  currencySymbol: string;
  locale: string;
}

export interface ChargingOption {
  name: string;
  monthlyFee: number;
  pricePerKwh: number;
  features?: string[];
}

export interface CountryPricing {
  volterra: ChargingOption;
  publicNoSub: ChargingOption;
  publicWithSub: ChargingOption;
}

export interface VehicleType {
  id: 'S' | 'M' | 'L';
  label: string;
  consumptionPer100km: number; // kWh per 100 km
}

// Vehicle types with average energy consumption
export const vehicleTypes: VehicleType[] = [
  { id: 'S', label: 'S', consumptionPer100km: 15 }, // Small cars: VW ID.3, Renault Zoe, etc.
  { id: 'M', label: 'M', consumptionPer100km: 18 }, // Medium cars: Tesla Model 3, VW ID.4, etc.
  { id: 'L', label: 'L', consumptionPer100km: 22 }, // Large cars: Tesla Model X, Mercedes EQS, etc.
];

// Country configurations
export const countries: Record<Country, CountryConfig> = {
  NO: {
    code: 'NO',
    name: 'Norge',
    currency: 'NOK',
    currencySymbol: 'kr',
    locale: 'nb-NO',
  },
  SE: {
    code: 'SE',
    name: 'Sverige',
    currency: 'SEK',
    currencySymbol: 'kr',
    locale: 'sv-SE',
  },
  DE: {
    code: 'DE',
    name: 'Deutschland',
    currency: 'EUR',
    currencySymbol: '€',
    locale: 'de-DE',
  },
  DK: {
    code: 'DK',
    name: 'Danmark',
    currency: 'DKK',
    currencySymbol: 'kr',
    locale: 'da-DK',
  },
};

// Market-specific pricing data
// Note: Volterra uses spot price + grid fee model in Nordics, fixed price in Germany
// For calculator simplicity, we use representative average prices
export const pricingData: Record<Country, CountryPricing> = {
  NO: {
    volterra: {
      name: 'Hjemmelading med Volterra',
      monthlyFee: 89, // NOK - subscription fee
      pricePerKwh: 1.1, // NOK - avg spot (0.5) + grid fee (0.6)
      features: [
        'Egen ladestasjon - lading opptil 22 kW',
        'Pålitelig - inkl. garanti og support',
        'Ingen blokkeringsavgift, ingen omvei, ingen venting',
      ],
    },
    publicNoSub: {
      name: 'Offentlig lading (uten abonnement)',
      monthlyFee: 0,
      pricePerKwh: 5.79, // NOK - Recharge drop-in average
    },
    publicWithSub: {
      name: 'Offentlig lading (med abonnement)',
      monthlyFee: 99, // NOK - estimated subscription
      pricePerKwh: 4.79, // NOK - Recharge Move subscription rate
    },
  },
  SE: {
    volterra: {
      name: 'Hemmaladdning med Volterra',
      monthlyFee: 329, // SEK - subscription with charger rental
      pricePerKwh: 1.7, // SEK - avg spot (0.7) + grid (1.0)
      features: [
        'Egen laddstation - laddning upp till 22 kW',
        'Pålitlig - inkl. garanti och support',
        'Ingen blockeringsavgift, ingen omväg, ingen väntan',
      ],
    },
    publicNoSub: {
      name: 'Offentlig laddning (utan abonnemang)',
      monthlyFee: 0,
      pricePerKwh: 5.6, // SEK - Mer Flexible AC rate
    },
    publicWithSub: {
      name: 'Offentlig laddning (med abonnemang)',
      monthlyFee: 299, // SEK - Mer Curious subscription
      pricePerKwh: 4.49, // SEK - Recharge with subscription
    },
  },
  DE: {
    volterra: {
      name: 'Laden zu Hause mit Volterra',
      monthlyFee: 34.99, // EUR - average of buy (8.99) and rent (26.99) + infrastructure
      pricePerKwh: 0.31, // EUR - fixed green electricity rate
      features: [
        'Eigene Ladestation - Laden mit bis zu 22 kW',
        'Zuverlässig - inkl. Garantie & Support',
        'Keine Blockiergebühr, kein Umweg, kein Warten',
      ],
    },
    publicNoSub: {
      name: 'Öffentliches Laden (ohne Abo)',
      monthlyFee: 0,
      pricePerKwh: 0.59, // EUR - typical public AC rate
    },
    publicWithSub: {
      name: 'Öffentliches Laden (mit Abo)',
      monthlyFee: 17.99, // EUR - typical subscription
      pricePerKwh: 0.39, // EUR - discounted rate with subscription
    },
  },
  DK: {
    volterra: {
      name: 'Hjemmeladning med Volterra',
      monthlyFee: 149, // DKK - estimated subscription
      pricePerKwh: 2.0, // DKK - spot + grid estimate
      features: [
        'Egen ladestation - opladning op til 22 kW',
        'Pålidelig - inkl. garanti og support',
        'Ingen blokeringsgebyr, ingen omvej, ingen ventetid',
      ],
    },
    publicNoSub: {
      name: 'Offentlig opladning (uden abonnement)',
      monthlyFee: 0,
      pricePerKwh: 3.19, // DKK - Recharge drop-in average
    },
    publicWithSub: {
      name: 'Offentlig opladning (med abonnement)',
      monthlyFee: 79, // DKK - estimated subscription
      pricePerKwh: 2.49, // DKK - discounted rate estimate
    },
  },
};

// Calculator configuration
export const calculatorConfig = {
  minMileage: 5000, // km per year
  maxMileage: 40000, // km per year
  defaultMileage: 11400, // km per year (average Norwegian driver)
  defaultVehicle: 'M' as const,
  defaultCountry: 'NO' as Country,
};

// Calculation helpers
export function calculateAnnualKwh(annualKm: number, vehicleType: VehicleType): number {
  return (annualKm / 100) * vehicleType.consumptionPer100km;
}

export function calculateMonthlyKwh(annualKwh: number): number {
  return annualKwh / 12;
}

export function calculateMonthlyCost(
  monthlyKwh: number,
  pricePerKwh: number,
  monthlyFee: number
): number {
  return monthlyKwh * pricePerKwh + monthlyFee;
}

export function calculateAnnualCost(monthlyCost: number): number {
  return monthlyCost * 12;
}

export function formatCurrency(
  amount: number,
  country: CountryConfig,
  decimals: number = 0
): string {
  // Format based on country convention
  const formatted = amount.toLocaleString(country.locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  
  // Position currency symbol based on locale convention
  if (country.code === 'DE') {
    return `${formatted} ${country.currencySymbol}`;
  }
  return `${formatted} ${country.currencySymbol}`;
}

export function formatPricePerKwh(
  price: number,
  country: CountryConfig
): string {
  const decimals = country.code === 'DE' ? 2 : 2;
  const formatted = price.toLocaleString(country.locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  
  if (country.code === 'DE') {
    return `${formatted} ${country.currencySymbol}/kWh`;
  }
  return `${formatted} ${country.currencySymbol}/kWh`;
}

// Get all calculations for a given input
export interface CalculationResult {
  option: ChargingOption;
  monthlyKwh: number;
  monthlyCost: number;
  annualCost: number;
  isCheapest: boolean;
}

export function calculateAllOptions(
  annualKm: number,
  vehicleTypeId: 'S' | 'M' | 'L',
  country: Country
): {
  volterra: CalculationResult;
  publicNoSub: CalculationResult;
  publicWithSub: CalculationResult;
} {
  const vehicleType = vehicleTypes.find((v) => v.id === vehicleTypeId)!;
  const pricing = pricingData[country];
  
  const annualKwh = calculateAnnualKwh(annualKm, vehicleType);
  const monthlyKwh = calculateMonthlyKwh(annualKwh);
  
  const results = {
    volterra: {
      option: pricing.volterra,
      monthlyKwh,
      monthlyCost: calculateMonthlyCost(monthlyKwh, pricing.volterra.pricePerKwh, pricing.volterra.monthlyFee),
      annualCost: 0,
      isCheapest: false,
    },
    publicNoSub: {
      option: pricing.publicNoSub,
      monthlyKwh,
      monthlyCost: calculateMonthlyCost(monthlyKwh, pricing.publicNoSub.pricePerKwh, pricing.publicNoSub.monthlyFee),
      annualCost: 0,
      isCheapest: false,
    },
    publicWithSub: {
      option: pricing.publicWithSub,
      monthlyKwh,
      monthlyCost: calculateMonthlyCost(monthlyKwh, pricing.publicWithSub.pricePerKwh, pricing.publicWithSub.monthlyFee),
      annualCost: 0,
      isCheapest: false,
    },
  };
  
  // Calculate annual costs
  results.volterra.annualCost = calculateAnnualCost(results.volterra.monthlyCost);
  results.publicNoSub.annualCost = calculateAnnualCost(results.publicNoSub.monthlyCost);
  results.publicWithSub.annualCost = calculateAnnualCost(results.publicWithSub.monthlyCost);
  
  // Determine cheapest option
  const costs = [
    { key: 'volterra', cost: results.volterra.annualCost },
    { key: 'publicNoSub', cost: results.publicNoSub.annualCost },
    { key: 'publicWithSub', cost: results.publicWithSub.annualCost },
  ];
  
  const cheapest = costs.reduce((min, curr) => (curr.cost < min.cost ? curr : min));
  results[cheapest.key as keyof typeof results].isCheapest = true;
  
  return results;
}
