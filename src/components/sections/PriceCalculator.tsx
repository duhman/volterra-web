"use client";

import { useState, useEffect } from "react";
import { Car, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  vehicleTypes,
  countries,
  pricingData,
  calculatorConfig,
  calculateAllOptions,
  formatCurrency,
  formatPricePerKwh,
  type Country,
  type VehicleType,
} from "@/lib/pricing-data";

interface AnimatedNumberProps {
  value: number;
  suffix?: string;
  decimals?: number;
}

function AnimatedNumber({ value, suffix = "", decimals = 0 }: AnimatedNumberProps) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const duration = 500;
    const steps = 30;
    const stepDuration = duration / steps;
    let currentStep = 0;
    const startValue = displayValue;
    const diff = value - startValue;

    const interval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(startValue + diff * easeOut);

      if (currentStep >= steps) {
        setDisplayValue(value);
        clearInterval(interval);
      }
    }, stepDuration);

    return () => clearInterval(interval);
  }, [value]);

  return (
    <span>
      {displayValue.toLocaleString("nb-NO", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
      {suffix && <span className="ml-1">{suffix}</span>}
    </span>
  );
}

// Car icon component for vehicle size
function CarIcon({ size }: { size: "S" | "M" | "L" }) {
  const scale = size === "S" ? 0.7 : size === "M" ? 0.85 : 1;
  return (
    <Car 
      className="transition-transform duration-200" 
      style={{ transform: `scale(${scale})` }}
      size={24}
    />
  );
}

export function PriceCalculator() {
  const [annualMileage, setAnnualMileage] = useState(calculatorConfig.defaultMileage);
  const [selectedVehicle, setSelectedVehicle] = useState<"S" | "M" | "L">(calculatorConfig.defaultVehicle);
  const [country] = useState<Country>(calculatorConfig.defaultCountry);

  const countryConfig = countries[country];
  const pricing = pricingData[country];
  const results = calculateAllOptions(annualMileage, selectedVehicle, country);

  return (
    <section 
      id="priskalkulator" 
      className="py-16 md:py-24 scroll-mt-20"
      style={{ backgroundColor: "oklch(26.72% 0.108 0.56)" }}
    >
      <div className="mx-auto max-w-[1120px] px-5">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Priskalkulator for elbillading
          </h2>
          <p className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto">
            Hjemmelading vs. offentlig ladestasjon? Finn ut hva som lønner seg!
          </p>
        </div>

        {/* Calculator Inputs */}
        <div className="space-y-10 mb-12">
          {/* Annual Mileage Slider */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <label className="text-white font-medium text-xl md:text-2xl">
                1. Årlig kjørelengde (km)
              </label>
              <span className="text-white font-bold text-2xl md:text-3xl">
                <AnimatedNumber value={annualMileage} /> km
              </span>
            </div>
            <div className="relative">
              <input
                type="range"
                min={calculatorConfig.minMileage}
                max={calculatorConfig.maxMileage}
                step={100}
                value={annualMileage}
                onChange={(e) => setAnnualMileage(Number(e.target.value))}
                className="w-full h-2 rounded-full appearance-none cursor-pointer
                  [&::-webkit-slider-thumb]:appearance-none
                  [&::-webkit-slider-thumb]:w-6
                  [&::-webkit-slider-thumb]:h-6
                  [&::-webkit-slider-thumb]:rounded-full
                  [&::-webkit-slider-thumb]:bg-white
                  [&::-webkit-slider-thumb]:shadow-lg
                  [&::-webkit-slider-thumb]:cursor-pointer
                  [&::-webkit-slider-thumb]:border-4
                  [&::-webkit-slider-thumb]:border-accent
                  [&::-moz-range-thumb]:w-6
                  [&::-moz-range-thumb]:h-6
                  [&::-moz-range-thumb]:rounded-full
                  [&::-moz-range-thumb]:bg-white
                  [&::-moz-range-thumb]:shadow-lg
                  [&::-moz-range-thumb]:cursor-pointer
                  [&::-moz-range-thumb]:border-4
                  [&::-moz-range-thumb]:border-accent
                  [&::-moz-range-thumb]:border-solid"
                style={{
                  background: `linear-gradient(to right, oklch(82.12% 0.143 111.38) 0%, oklch(82.12% 0.143 111.38) ${
                    ((annualMileage - calculatorConfig.minMileage) /
                      (calculatorConfig.maxMileage - calculatorConfig.minMileage)) *
                    100
                  }%, rgba(255,255,255,0.3) ${
                    ((annualMileage - calculatorConfig.minMileage) /
                      (calculatorConfig.maxMileage - calculatorConfig.minMileage)) *
                    100
                  }%, rgba(255,255,255,0.3) 100%)`,
                }}
              />
              <div className="flex justify-between mt-2 text-white/60 text-base">
                <span>{calculatorConfig.minMileage.toLocaleString("nb-NO")} km</span>
                <span>{calculatorConfig.maxMileage.toLocaleString("nb-NO")} km</span>
              </div>
            </div>
          </div>

          {/* Vehicle Type Selection */}
          <div>
            <label className="text-white font-medium text-xl md:text-2xl block mb-4">
              2. Velg biltype
            </label>
            <div className="grid grid-cols-3 gap-4">
              {vehicleTypes.map((vehicle) => (
                <button
                  key={vehicle.id}
                  onClick={() => setSelectedVehicle(vehicle.id)}
                  className={cn(
                    "relative p-6 rounded-xl transition-all duration-300 flex flex-col items-center justify-center gap-2",
                    selectedVehicle === vehicle.id
                      ? "bg-accent text-dark shadow-lg shadow-celery/30"
                      : "bg-white/10 text-white hover:bg-white/20"
                  )}
                >
                  <CarIcon size={vehicle.id} />
                  <span className="font-bold text-xl">{vehicle.label}</span>
                  <span className="text-sm opacity-70">
                    {vehicle.consumptionPer100km} kWh/100km
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Volterra Card */}
          <ResultCard
            result={results.volterra}
            countryConfig={countryConfig}
            isVolterra
          />

          {/* Public No Subscription Card */}
          <ResultCard
            result={results.publicNoSub}
            countryConfig={countryConfig}
          />

          {/* Public With Subscription Card */}
          <ResultCard
            result={results.publicWithSub}
            countryConfig={countryConfig}
          />
        </div>

        {/* CTA Button */}
        <div className="text-center mt-12">
          <a
            href="/no/for-beboere"
            className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-dark rounded-xl font-bold text-xl
              transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-celery/30"
          >
            Lær mer om Volterra
          </a>
        </div>
      </div>
    </section>
  );
}

interface ResultCardProps {
  result: ReturnType<typeof calculateAllOptions>["volterra"];
  countryConfig: typeof countries[Country];
  isVolterra?: boolean;
}

function ResultCard({ result, countryConfig, isVolterra = false }: ResultCardProps) {
  const { option, monthlyCost, annualCost, isCheapest } = result;

  return (
    <div
      className={cn(
        "relative p-6 rounded-2xl transition-all duration-300",
        isVolterra 
          ? "bg-white border-2 border-accent shadow-xl" 
          : "bg-gallery border border-gray-200"
      )}
    >
      {/* Cheapest Badge */}
      {isCheapest && (
        <div className="absolute -top-3 right-4 px-3 py-1 bg-accent text-dark text-base font-bold rounded-full">
          Billigst
        </div>
      )}

      {/* Card Header */}
      <h3 className="text-xl md:text-2xl font-bold text-dark mb-4 pr-16">
        {option.name}
      </h3>

      {/* Monthly Cost */}
      <div className="mb-4">
        <div className="flex items-baseline gap-1">
          <span className="text-5xl md:text-6xl font-bold text-dark">
            <AnimatedNumber value={Math.round(monthlyCost)} />
          </span>
          <span className="text-2xl text-dark/70">{countryConfig.currencySymbol}</span>
        </div>
        <p className="text-dark/60 text-base md:text-lg">Månedlige kostnader</p>
        <p className="text-dark/60 text-base md:text-lg">
          Årlige kostnader: {formatCurrency(annualCost, countryConfig)}
        </p>
      </div>

      {/* Pricing Details */}
      <div className="border-t border-gray-200 pt-4 space-y-2">
        <div className="flex justify-between text-base">
          <span className="text-dark/70">Grunnpris:</span>
          <span className="text-dark font-medium">
            {formatCurrency(option.monthlyFee, countryConfig)}
          </span>
        </div>
        <div className="flex justify-between text-base">
          <span className="text-dark/70">Strømpris:</span>
          <span className="text-dark font-medium">
            {formatPricePerKwh(option.pricePerKwh, countryConfig)}
          </span>
        </div>
      </div>

      {/* Features (only for Volterra) */}
      {isVolterra && option.features && (
        <div className="mt-4 pt-4 border-t border-gray-200 space-y-2">
          {option.features.map((feature, index) => (
            <div key={index} className="flex items-start gap-2 text-base">
              <Check className="w-5 h-5 text-accent mt-0.5 shrink-0" />
              <span className="text-dark/70">{feature}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
