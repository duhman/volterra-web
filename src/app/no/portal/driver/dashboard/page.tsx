"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import {
  Zap,
  Battery,
  Leaf,
  CreditCard,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
} from "lucide-react";
import { useDriverPortalAuth } from "@/components/driver-portal/DriverPortalAuthContext";
import {
  getActiveProducts,
  getMonthlyRecurringCost,
  getOnboardingProgress,
} from "@/lib/driver-portal/mock-data";
import {
  StatCard,
  StatCardGrid,
  CircularProgress,
  Breadcrumb,
} from "@/components/portal/ui";
import Link from "next/link";

function QuickActions() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="portal-card p-6"
    >
      <h3 className="text-lg font-semibold text-dark mb-4">Quick Actions</h3>
      <div className="space-y-3">
        <Link
          href="/no/portal/driver/subscription"
          className="flex items-center justify-between p-3 rounded-lg bg-snow hover:bg-gallery transition-colors group"
        >
          <span className="text-sm font-medium text-dark">
            Manage subscription
          </span>
          <ArrowRight className="w-4 h-4 text-muted group-hover:translate-x-1 transition-transform" />
        </Link>
        <Link
          href="/no/portal/driver/billing"
          className="flex items-center justify-between p-3 rounded-lg bg-snow hover:bg-gallery transition-colors group"
        >
          <span className="text-sm font-medium text-dark">View invoices</span>
          <ArrowRight className="w-4 h-4 text-muted group-hover:translate-x-1 transition-transform" />
        </Link>
        <Link
          href="/no/portal/driver/support"
          className="flex items-center justify-between p-3 rounded-lg bg-snow hover:bg-gallery transition-colors group"
        >
          <span className="text-sm font-medium text-dark">Get support</span>
          <ArrowRight className="w-4 h-4 text-muted group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
}

function RecentActivity() {
  const { profile } = useDriverPortalAuth();
  const recentSessions = profile.recentSessions.slice(0, 3);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="portal-card p-6"
    >
      <h3 className="text-lg font-semibold text-dark mb-4">
        Recent charging sessions
      </h3>
      <div className="space-y-3">
        {recentSessions.map((session) => (
          <div
            key={session.id}
            className="flex items-center justify-between p-3 rounded-lg bg-snow"
          >
            <div className="flex-1">
              <p className="text-sm font-medium text-dark">
                {session.chargerName}
              </p>
              <p className="text-xs text-dark/60">
                {session.date.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-dark">
                {session.energy.toFixed(1)} kWh
              </p>
              <p className="text-xs text-dark/60">
                {session.cost.toFixed(2)} kr
              </p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function OnboardingStatus() {
  const { profile } = useDriverPortalAuth();
  const progress = useMemo(
    () => getOnboardingProgress(profile.onboardingSteps),
    [profile.onboardingSteps],
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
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
            {progress.completed} of {progress.total} steps completed
          </p>
          {progress.percent === 100 ? (
            <p className="text-sm font-medium text-green-600">
              Onboarding complete!
            </p>
          ) : (
            <p className="text-sm font-medium text-muted">In progress</p>
          )}
        </div>
      </div>
      <div className="space-y-2">
        {profile.onboardingSteps.slice(0, 3).map((step) => (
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

export default function DriverDashboardPage() {
  const { profile, user } = useDriverPortalAuth();
  
  const activeProducts = useMemo(
    () => getActiveProducts(profile.products),
    [profile.products],
  );
  
  const monthlyRecurring = useMemo(
    () => getMonthlyRecurringCost(profile.products),
    [profile.products],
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
          Welcome, {user?.name?.split(" ")[0]}!
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-dark/60 mt-1"
        >
          Here's an overview of your charging services
        </motion.p>
      </div>

      {/* Stats Grid */}
      <StatCardGrid>
        <StatCard
          title="Active products"
          value={activeProducts.length}
          subtitle={`Monthly cost: ${monthlyRecurring} kr`}
          icon={Zap}
          status="success"
          delay={0}
        />
        <StatCard
          title="Total energy used"
          value={`${profile.stats.totalEnergy.toLocaleString("en-US")} kWh`}
          subtitle={`${profile.stats.totalSessions} sessions`}
          icon={Battery}
          status="neutral"
          delay={0.05}
        />
        <StatCard
          title="CO₂ saved"
          value={`${profile.stats.co2Saved} kg`}
          subtitle="Equivalent to 24 trees planted"
          icon={Leaf}
          status="success"
          delay={0.1}
        />
        <StatCard
          title="Total spent"
          value={`${profile.stats.totalCost.toLocaleString("en-US")} kr`}
          subtitle={`Avg: ${(profile.stats.totalCost / profile.stats.totalSessions).toFixed(0)} kr/session`}
          icon={CreditCard}
          status="neutral"
          delay={0.15}
        />
      </StatCardGrid>

      {/* Secondary Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <QuickActions />
        <RecentActivity />
        <OnboardingStatus />
      </div>
    </div>
  );
}
