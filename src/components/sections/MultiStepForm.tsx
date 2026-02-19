"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Check, User, Building2, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";

interface FormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
}

const steps = [
  { id: 1, title: "Kontaktinfo", icon: User },
  { id: 2, title: "Borettslag", icon: Building2 },
  { id: 3, title: "Melding", icon: MessageSquare },
];

export function MultiStepForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const formRef = useRef<HTMLFormElement>(null);

  const updateField = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validateStep = (step: number): boolean => {
    const newErrors: Partial<FormData> = {};

    if (step === 1) {
      if (!formData.name.trim()) newErrors.name = "Navn er påkrevd";
      if (!formData.email.trim()) {
        newErrors.email = "E-post er påkrevd";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = "Ugyldig e-postadresse";
      }
    }

    if (step === 2) {
      if (!formData.company.trim()) newErrors.company = "Borettslag/Sameie er påkrevd";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep) && currentStep < 3) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep(currentStep)) {
      formRef.current?.submit();
    }
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0,
    }),
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-4">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    "w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 border-2",
                    currentStep > step.id
                      ? "bg-sea border-sea text-white"
                      : currentStep === step.id
                      ? "bg-white border-sea text-sea shadow-lg shadow-sea/20"
                      : "bg-white border-gray-200 text-gray-400"
                  )}
                >
                  {currentStep > step.id ? (
                    <Check size={20} />
                  ) : (
                    <step.icon size={20} />
                  )}
                </div>
                <span
                  className={cn(
                    "mt-2 text-xs font-medium hidden sm:block",
                    currentStep >= step.id ? "text-dark" : "text-gray-400"
                  )}
                >
                  {step.title}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={cn(
                    "w-16 sm:w-24 h-0.5 mx-2 transition-colors duration-300",
                    currentStep > step.id ? "bg-sea" : "bg-gray-200"
                  )}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Form */}
      <form ref={formRef} action="/api/contact" method="post" onSubmit={handleSubmit}>
        {/* Hidden fields for all data */}
        <input type="hidden" name="name" value={formData.name} />
        <input type="hidden" name="email" value={formData.email} />
        <input type="hidden" name="phone" value={formData.phone} />
        <input type="hidden" name="company" value={formData.company} />
        <input type="hidden" name="message" value={formData.message} />

        <div className="bg-white rounded-2xl shadow-xl shadow-daintree/5 p-8 md:p-10 border border-gray-100 overflow-hidden">
          <AnimatePresence mode="wait" custom={currentStep}>
            {currentStep === 1 && (
              <motion.div
                key="step1"
                custom={1}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-3xl md:text-4xl font-bold text-dark mb-2">Dine kontaktopplysninger</h3>
                  <p className="text-xl text-dark/60">Vi trenger litt informasjon for å kontakte deg.</p>
                </div>

                <FloatingInput
                  id="name"
                  label="Navn"
                  value={formData.name}
                  onChange={(v) => updateField("name", v)}
                  error={errors.name}
                  required
                />

                <FloatingInput
                  id="email"
                  label="E-post"
                  type="email"
                  value={formData.email}
                  onChange={(v) => updateField("email", v)}
                  error={errors.email}
                  required
                />

                <FloatingInput
                  id="phone"
                  label="Telefon (valgfritt)"
                  type="tel"
                  value={formData.phone}
                  onChange={(v) => updateField("phone", v)}
                />
              </motion.div>
            )}

            {currentStep === 2 && (
              <motion.div
                key="step2"
                custom={1}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-3xl md:text-4xl font-bold text-dark mb-2">Om borettslaget</h3>
                  <p className="text-xl text-dark/60">Fortell oss om borettslaget eller sameiet.</p>
                </div>

                <FloatingInput
                  id="company"
                  label="Borettslag / Sameie"
                  value={formData.company}
                  onChange={(v) => updateField("company", v)}
                  error={errors.company}
                  required
                />
              </motion.div>
            )}

            {currentStep === 3 && (
              <motion.div
                key="step3"
                custom={1}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-3xl md:text-4xl font-bold text-dark mb-2">Har du noe å legge til?</h3>
                  <p className="text-xl text-dark/60">Del gjerne mer informasjon om deres behov.</p>
                </div>

                <FloatingTextarea
                  id="message"
                  label="Melding (valgfritt)"
                  value={formData.message}
                  onChange={(v) => updateField("message", v)}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-10 pt-6 border-t border-gray-100">
            <button
              type="button"
              onClick={prevStep}
              className={cn(
                "flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all",
                currentStep === 1
                  ? "opacity-0 pointer-events-none"
                  : "text-dark hover:bg-gray-100"
              )}
            >
              <ArrowLeft size={18} />
              Tilbake
            </button>

            {currentStep < 3 ? (
              <button
                type="button"
                onClick={nextStep}
                className="flex items-center gap-2 px-8 py-3 bg-sea text-white rounded-xl font-medium hover:bg-sea/90 transition-all hover:shadow-lg hover:shadow-sea/20 hover:-translate-y-0.5"
              >
                Neste
                <ArrowRight size={18} />
              </button>
            ) : (
              <button
                type="submit"
                className="flex items-center gap-2 px-8 py-3 bg-sea text-white rounded-xl font-medium hover:bg-sea/90 transition-all hover:shadow-lg hover:shadow-sea/20 hover:-translate-y-0.5"
              >
                Send forespørsel
                <Check size={18} />
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}

interface FloatingInputProps {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
}

function FloatingInput({
  id,
  label,
  type = "text",
  value,
  onChange,
  error,
  required,
}: FloatingInputProps) {
  const [focused, setFocused] = useState(false);
  const isActive = focused || value.length > 0;

  return (
    <div className="relative">
      <input
        type={type}
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={cn(
          "peer w-full px-4 pt-6 pb-2 border-2 rounded-xl bg-white text-dark text-lg transition-all duration-200 outline-none",
          error
            ? "border-red-400 focus:border-red-500"
            : "border-gray-200 focus:border-sea"
        )}
        placeholder=" "
      />
      <label
        htmlFor={id}
        className={cn(
          "absolute left-4 transition-all duration-200 pointer-events-none",
          isActive
            ? "top-2 text-sm font-medium"
            : "top-1/2 -translate-y-1/2 text-lg",
          error ? "text-red-500" : isActive ? "text-sea" : "text-gray-400"
        )}
      >
        {label}
        {required && <span className="text-red-400 ml-0.5">*</span>}
      </label>
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-1.5 text-base text-red-500"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
}

interface FloatingTextareaProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
}

function FloatingTextarea({ id, label, value, onChange }: FloatingTextareaProps) {
  const [focused, setFocused] = useState(false);
  const isActive = focused || value.length > 0;

  return (
    <div className="relative">
      <textarea
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        rows={5}
        className="peer w-full px-4 pt-6 pb-2 border-2 rounded-xl bg-white text-dark text-lg transition-all duration-200 outline-none border-gray-200 focus:border-sea resize-none"
        placeholder=" "
      />
      <label
        htmlFor={id}
        className={cn(
          "absolute left-4 transition-all duration-200 pointer-events-none",
          isActive
            ? "top-2 text-sm font-medium text-sea"
            : "top-6 text-lg text-gray-400"
        )}
      >
        {label}
      </label>
    </div>
  );
}
