"use client";

import { motion } from "framer-motion";
import {
  CheckCircle2,
  Circle,
  Clock,
  FileText,
  Wrench,
  Zap,
  Users,
  PartyPopper,
  Phone,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePortalAuth } from "@/components/portal/PortalAuthContext";
import { getOnboardingProgress } from "@/lib/portal/mock-data";
import { CircularProgress, Breadcrumb, toast } from "@/components/portal/ui";
import { cn } from "@/lib/utils";

const stepIcons: Record<string, typeof CheckCircle2> = {
  contract: FileText,
  survey: Wrench,
  installation: Zap,
  training: Users,
  live: PartyPopper,
};

function TimelineStep({
  step,
  isLast,
  onToggle,
}: {
  step: {
    id: string;
    title: string;
    description: string;
    completed: boolean;
    date?: Date;
  };
  isLast: boolean;
  onToggle: () => void;
}) {
  const Icon = stepIcons[step.id] || Circle;

  return (
    <div className="relative flex gap-6">
      {/* Timeline line */}
      {!isLast && (
        <div
          className={cn(
            "absolute left-5 top-12 w-0.5 h-full -ml-px",
            step.completed ? "bg-green-500" : "bg-snow",
          )}
        />
      )}

      {/* Icon */}
      <div
        className={cn(
          "relative z-10 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0",
          step.completed
            ? "bg-green-500 text-white"
            : "bg-snow text-dark/60 border-2 border-snow",
        )}
      >
        {step.completed ? (
          <CheckCircle2 className="w-5 h-5" />
        ) : (
          <Icon className="w-5 h-5" />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 pb-8">
        <div className="portal-card p-5">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3
                className={cn(
                  "font-semibold",
                  step.completed ? "text-dark" : "text-dark/60",
                )}
              >
                {step.title}
              </h3>
              {step.date && (
                <p className="text-xs text-dark/60 mt-1">
                  <Clock className="w-3 h-3 inline mr-1" />
                  {step.date.toLocaleDateString("nb-NO", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              )}
            </div>
            <Button
              variant={step.completed ? "outline" : "default"}
              size="sm"
              onClick={onToggle}
              className={cn(
                step.completed
                  ? "border-green-500 text-green-600 hover:bg-green-50"
                  : "bg-dark hover:bg-dark/90",
              )}
            >
              {step.completed ? "Angre" : "Marker som fullført"}
            </Button>
          </div>
          <p className="text-sm text-dark/60">{step.description}</p>
        </div>
      </div>
    </div>
  );
}

function ContactCard({
  role,
  name,
  phone,
  email,
}: {
  role: string;
  name: string;
  phone: string;
  email: string;
}) {
  return (
    <div className="portal-card p-5">
      <p className="text-xs text-dark/60 uppercase tracking-wide mb-2">
        {role}
      </p>
      <p className="font-semibold text-dark mb-3">{name}</p>
      <div className="space-y-2">
        <a
          href={`tel:${phone}`}
          className="flex items-center gap-2 text-sm text-muted hover:underline"
        >
          <Phone className="w-4 h-4" />
          {phone}
        </a>
        <a
          href={`mailto:${email}`}
          className="flex items-center gap-2 text-sm text-muted hover:underline"
        >
          <Mail className="w-4 h-4" />
          {email}
        </a>
      </div>
    </div>
  );
}

export default function OnboardingPage() {
  const { facility, updateOnboardingStep } = usePortalAuth();
  const progress = getOnboardingProgress(facility.onboardingSteps);

  const handleToggleStep = (stepId: string, currentCompleted: boolean) => {
    const step = facility.onboardingSteps.find((s) => s.id === stepId);
    updateOnboardingStep(stepId, !currentCompleted);
    if (step) {
      toast.success(
        !currentCompleted
          ? `${step.title} er fullført`
          : `${step.title} er markert som ufullstendig`,
      );
    }
  };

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
          Onboarding
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-dark/60 mt-1"
        >
          Følg fremdriften av installasjonen hos {facility.name}
        </motion.p>
      </div>

      {/* Progress Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="portal-card p-6"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <CircularProgress
              value={progress.percent}
              size="lg"
              autoColor={{ low: 30, medium: 70 }}
            />
            <div>
              <h2 className="text-xl font-bold text-dark mb-1">
                {progress.percent === 100
                  ? "Onboarding fullført! 🎉"
                  : "Onboarding pågår"}
              </h2>
              <p className="text-dark/60">
                {progress.completed} av {progress.total} steg fullført
              </p>
            </div>
          </div>

          {progress.percent === 100 && (
            <div className="bg-green-50 rounded-xl p-4 border border-green-200">
              <p className="text-sm text-green-700">
                <strong>Gratulerer!</strong> Ladeanlegget er nå i full drift.
                <br />
                Ta kontakt med oss hvis du har spørsmål.
              </p>
            </div>
          )}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Timeline */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-lg font-semibold text-dark mb-6">
              Fremdriftsplan
            </h2>
            <div className="space-y-0">
              {facility.onboardingSteps.map((step, index) => (
                <TimelineStep
                  key={step.id}
                  step={step}
                  isLast={index === facility.onboardingSteps.length - 1}
                  onToggle={() => handleToggleStep(step.id, step.completed)}
                />
              ))}
            </div>
          </motion.div>
        </div>

        {/* Contacts */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-lg font-semibold text-dark mb-6">
              Dine kontakter
            </h2>
            <div className="space-y-4">
              <ContactCard
                role="Salgsansvarlig"
                name="Erik Johansen"
                phone="+47 987 65 432"
                email="erik@volterra.example.com"
              />
              <ContactCard
                role="Prosjektleder"
                name="Maria Andersen"
                phone="+47 912 34 567"
                email="maria@volterra.example.com"
              />
              <ContactCard
                role="Teknisk support"
                name="Support-teamet"
                phone="+47 800 12 345"
                email="support@volterra.example.com"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
