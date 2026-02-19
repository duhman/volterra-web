"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import {
  Zap,
  Battery,
  Leaf,
  Wallet,
  Users,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { usePortalAuth } from "@/components/portal/PortalAuthContext";
import { getChargerStats, getOnboardingProgress } from "@/lib/portal/mock-data";
import {
  StatCard,
  StatCardGrid,
  CircularProgress,
  Breadcrumb,
} from "@/components/portal/ui";

function ChargerStatusOverview() {
  const { facility } = usePortalAuth();
  // Memoize stats calculation to prevent recalculation on unrelated re-renders
  const stats = useMemo(
    () => getChargerStats(facility.chargers),
    [facility.chargers],
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="portal-card p-6"
    >
      <h3 className="text-lg font-semibold text-dark mb-4">
        Laderstatus oversikt
      </h3>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-sm text-dark/60">Tilkoblet</span>
          </div>
          <span className="font-semibold text-dark">{stats.online}</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <span className="text-sm text-dark/60">Frakoblet</span>
          </div>
          <span className="font-semibold text-dark">{stats.offline}</span>
        </div>
        <div className="h-px bg-snow my-2" />
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-muted" />
            <span className="text-sm text-dark/60">Private</span>
          </div>
          <span className="font-semibold text-dark">{stats.private}</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-sea" />
            <span className="text-sm text-dark/60">Delte</span>
          </div>
          <span className="font-semibold text-dark">{stats.shared}</span>
        </div>
      </div>
    </motion.div>
  );
}

function OnboardingStatus() {
  const { facility } = usePortalAuth();
  // Memoize progress calculation
  const progress = useMemo(
    () => getOnboardingProgress(facility.onboardingSteps),
    [facility.onboardingSteps],
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="portal-card p-6"
    >
      <h3 className="text-lg font-semibold text-dark mb-4">
        Onboarding status
      </h3>
      <div className="flex items-center gap-4 mb-4">
        <CircularProgress
          value={progress.percent}
          size="lg"
          autoColor={{ low: 30, medium: 70 }}
        />
        <div>
          <p className="text-sm text-dark/60">
            {progress.completed} av {progress.total} steg fullført
          </p>
          {progress.percent === 100 ? (
            <p className="text-sm font-medium text-green-600">
              Onboarding fullført!
            </p>
          ) : (
            <p className="text-sm font-medium text-muted">Pågående</p>
          )}
        </div>
      </div>
      <div className="space-y-2">
        {facility.onboardingSteps.slice(0, 3).map((step) => (
          <div key={step.id} className="flex items-center gap-2 text-sm">
            {step.completed ? (
              <CheckCircle2 className="w-4 h-4 text-green-500" />
            ) : (
              <AlertCircle className="w-4 h-4 text-amber-500" />
            )}
            <span
              className={
                step.completed
                  ? "text-dark/60"
                  : "text-dark font-medium"
              }
            >
              {step.title}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default function DashboardPage() {
  const { facility, user } = usePortalAuth();
  // Memoize stats to prevent recalculation on unrelated state changes
  const stats = useMemo(
    () => getChargerStats(facility.chargers),
    [facility.chargers],
  );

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
          Velkommen, {user?.name?.split(" ")[0]}!
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-dark/60 mt-1"
        >
          Her er en oversikt over {facility.name}
        </motion.p>
      </div>

      {/* Stats Grid - using reusable StatCardGrid */}
      <StatCardGrid>
        <StatCard
          title="Totalt antall ladere"
          value={stats.total}
          subtitle={`${stats.online} tilkoblet, ${stats.offline} frakoblet`}
          icon={Zap}
          status={stats.offline > 0 ? "warning" : "success"}
          delay={0}
        />
        <StatCard
          title="Energi denne måneden"
          value={`${facility.energy.monthlyKwh.toLocaleString("nb-NO")} kWh`}
          icon={Battery}
          trend={{ value: 12, label: "fra forrige mnd" }}
          status="neutral"
          delay={0.05}
        />
        <StatCard
          title="CO₂ spart"
          value={`${facility.energy.co2SavedKg} kg`}
          subtitle="Tilsvarende 24 trær plantet"
          icon={Leaf}
          status="success"
          delay={0.1}
        />
        <StatCard
          title="Månedlig inntekt"
          value={`${facility.finance.monthlyRevenue.toLocaleString("nb-NO")} kr`}
          subtitle={`Kostnad: ${facility.finance.monthlyCost.toLocaleString("nb-NO")} kr`}
          icon={Wallet}
          status="success"
          delay={0.15}
        />
      </StatCardGrid>

      {/* Secondary Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ChargerStatusOverview />
        <OnboardingStatus />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="portal-card p-6"
        >
          <h3 className="text-lg font-semibold text-dark mb-4">Brukere</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-muted" />
                <span className="text-sm text-dark/60">Styremedlemmer</span>
              </div>
              <span className="font-semibold text-dark">
                {facility.boardMembers.length}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-sea" />
                <span className="text-sm text-dark/60">
                  Abonnenter (delt)
                </span>
              </div>
              <span className="font-semibold text-dark">
                {facility.subscribers.length}
              </span>
            </div>
          </div>
          <div className="mt-6 pt-4 border-t border-snow">
            <p className="text-sm text-dark/60">
              Utnyttelsesgrad denne mnd:
            </p>
            <div className="mt-2 bg-snow rounded-full h-3 overflow-hidden">
              <div
                className="h-full bg-muted rounded-full transition-all"
                style={{ width: `${facility.energy.utilizationPercent}%` }}
              />
            </div>
            <p className="text-right text-sm font-medium text-dark mt-1">
              {facility.energy.utilizationPercent}%
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
