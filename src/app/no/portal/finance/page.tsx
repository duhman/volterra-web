"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  Zap,
  Calendar,
  History,
  Edit2,
  Check,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { usePortalAuth } from "@/components/portal/PortalAuthContext";
import {
  StatCard,
  StatCardGrid,
  Breadcrumb,
  toast,
} from "@/components/portal/ui";
import { cn } from "@/lib/utils";

function SurchargeEditor() {
  const { facility, updateSurcharge } = usePortalAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(
    facility.finance.surchargeKrPerKwh.toString(),
  );

  const handleSave = () => {
    const newValue = parseFloat(value);
    if (!isNaN(newValue) && newValue >= 0 && newValue <= 5) {
      updateSurcharge(newValue);
      setIsEditing(false);
      toast.success(`Strømpåslag oppdatert til ${newValue.toFixed(2)} kr/kWh`);
    } else {
      toast.error("Ugyldig verdi. Må være mellom 0 og 5 kr/kWh");
    }
  };

  const handleCancel = () => {
    setValue(facility.finance.surchargeKrPerKwh.toString());
    setIsEditing(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="portal-card p-6"
    >
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-dark">Strømpåslag</h3>
          <p className="text-sm text-dark/60 mt-1">
            Tillegg per kWh for delt lading
          </p>
        </div>
        {!isEditing && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsEditing(true)}
          >
            <Edit2 className="w-4 h-4 mr-2" />
            Endre
          </Button>
        )}
      </div>

      <div className="flex items-end gap-4">
        <div className="flex-1">
          <p className="text-xs text-dark/60 mb-2">Nåværende påslag</p>
          {isEditing ? (
            <div className="flex items-center gap-2">
              <Input
                type="number"
                step="0.05"
                min="0"
                max="5"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="w-32 text-2xl font-bold"
              />
              <span className="text-lg text-dark/60">kr/kWh</span>
            </div>
          ) : (
            <p className="text-4xl font-bold text-dark">
              {facility.finance.surchargeKrPerKwh.toFixed(2)}{" "}
              <span className="text-lg font-normal text-dark/60">
                kr/kWh
              </span>
            </p>
          )}
        </div>
      </div>

      {isEditing && (
        <div className="flex items-center gap-2 mt-4">
          <Button
            onClick={handleSave}
            className="bg-dark hover:bg-dark/90"
          >
            <Check className="w-4 h-4 mr-2" />
            Lagre
          </Button>
          <Button variant="outline" onClick={handleCancel}>
            <X className="w-4 h-4 mr-2" />
            Avbryt
          </Button>
          <p className="text-xs text-dark/60 ml-4">
            Tillatte verdier: 0.00 - 5.00 kr/kWh
          </p>
        </div>
      )}

      <div className="mt-6 pt-6 border-t border-snow">
        <p className="text-sm text-dark/60">
          <Zap className="w-4 h-4 inline mr-1" />
          Påslaget legges til Norgespris for alle ladeøkter på delte ladere.
        </p>
      </div>
    </motion.div>
  );
}

function PriceHistory() {
  const { facility } = usePortalAuth();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="portal-card p-6"
    >
      <div className="flex items-center gap-3 mb-6">
        <History className="w-5 h-5 text-muted" />
        <h3 className="text-lg font-semibold text-dark">Prishistorikk</h3>
      </div>

      {facility.priceHistory.length === 0 ? (
        <p className="text-sm text-dark/60 text-center py-8">
          Ingen prisendringer registrert ennå
        </p>
      ) : (
        <div className="space-y-4">
          {facility.priceHistory
            .slice()
            .reverse()
            .slice(0, 5)
            .map((change) => (
              <div
                key={change.id}
                className="flex items-center justify-between p-3 bg-snow/50 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <Calendar className="w-4 h-4 text-dark/60" />
                  <div>
                    <p className="text-sm text-dark">
                      {change.previousSurcharge.toFixed(2)} →{" "}
                      {change.newSurcharge.toFixed(2)} kr/kWh
                    </p>
                    <p className="text-xs text-dark/60">
                      {change.date.toLocaleDateString("nb-NO", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                </div>
                <p className="text-xs text-dark/60">
                  av {change.changedBy}
                </p>
              </div>
            ))}
        </div>
      )}
    </motion.div>
  );
}

function MonthlyBreakdown() {
  const { facility } = usePortalAuth();
  const margin = facility.finance.monthlyRevenue - facility.finance.monthlyCost;
  const marginPercent = Math.round(
    (margin / facility.finance.monthlyRevenue) * 100,
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="portal-card p-6"
    >
      <h3 className="text-lg font-semibold text-dark mb-6">
        Månedlig oversikt
      </h3>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-dark/60">Inntekter</span>
          <span className="font-semibold text-green-600">
            +{facility.finance.monthlyRevenue.toLocaleString("nb-NO")} kr
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-dark/60">Kostnader</span>
          <span className="font-semibold text-red-600">
            -{facility.finance.monthlyCost.toLocaleString("nb-NO")} kr
          </span>
        </div>
        <div className="h-px bg-snow" />
        <div className="flex items-center justify-between">
          <span className="font-medium text-dark">Margin</span>
          <span
            className={cn(
              "font-bold",
              margin >= 0 ? "text-green-600" : "text-red-600",
            )}
          >
            {margin >= 0 ? "+" : ""}
            {margin.toLocaleString("nb-NO")} kr
          </span>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-snow">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-dark/60">Marginprosent</span>
          <span className="text-sm font-medium text-dark">
            {marginPercent}%
          </span>
        </div>
        <div className="h-3 bg-snow rounded-full overflow-hidden">
          <div
            className={cn(
              "h-full rounded-full transition-all",
              marginPercent >= 20
                ? "bg-green-500"
                : marginPercent >= 10
                  ? "bg-amber-500"
                  : "bg-red-500",
            )}
            style={{ width: `${Math.min(marginPercent, 100)}%` }}
          />
        </div>
      </div>
    </motion.div>
  );
}

export default function FinancePage() {
  const { facility } = usePortalAuth();
  const margin = facility.finance.monthlyRevenue - facility.finance.monthlyCost;

  return (
    <div className="space-y-8">
      {/* Breadcrumb */}
      <Breadcrumb />

      {/* Header */}
      <div>
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl lg:text-3xl font-bold text-dark"
        >
          Økonomi
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-dark/60 mt-1"
        >
          Følg inntekter, kostnader og juster prising
        </motion.p>
      </div>

      {/* Stats Grid */}
      <StatCardGrid>
        <StatCard
          title="Månedlig inntekt"
          value={`${facility.finance.monthlyRevenue.toLocaleString("nb-NO")} kr`}
          icon={Wallet}
          status="success"
          trend={{ value: 12, label: "fra forrige mnd" }}
          delay={0}
        />
        <StatCard
          title="Månedlig kostnad"
          value={`${facility.finance.monthlyCost.toLocaleString("nb-NO")} kr`}
          icon={TrendingDown}
          status="error"
          delay={0.05}
        />
        <StatCard
          title="Netto margin"
          value={`${margin.toLocaleString("nb-NO")} kr`}
          icon={TrendingUp}
          status={margin >= 0 ? "success" : "error"}
          delay={0.1}
        />
        <StatCard
          title="Påslag per kWh"
          value={`${facility.finance.surchargeKrPerKwh.toFixed(2)} kr`}
          icon={Zap}
          status="neutral"
          delay={0.15}
        />
      </StatCardGrid>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SurchargeEditor />
        <PriceHistory />
      </div>

      <MonthlyBreakdown />
    </div>
  );
}
