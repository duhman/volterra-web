"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";
import { Eye, EyeOff, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { usePortalAuthSafe } from "@/components/portal/PortalAuthContext";
import { demoCredentials } from "@/lib/portal/mock-data";

function LoginForm() {
  const router = useRouter();
  const auth = usePortalAuthSafe();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Redirect if already authenticated (wait for loading to complete)
  useEffect(() => {
    if (auth && !auth.isLoading && auth.isAuthenticated) {
      router.push("/no/portal/dashboard");
    }
  }, [auth, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    if (auth?.login(email, password)) {
      router.push("/no/portal/dashboard");
    } else {
      setError("Feil e-post eller passord. Prøv demo-innlogging nedenfor.");
      setIsLoading(false);
    }
  };

  const fillDemoCredentials = () => {
    setEmail(demoCredentials.email);
    setPassword(demoCredentials.password);
    setError("");
  };

  return (
    <div className="min-h-[70vh] bg-snow flex items-center justify-center py-16 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="bg-white rounded-2xl shadow-lg border border-snow p-8">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center p-2.5">
                <Image
                  src="/volterra-logo-symbol-green.svg"
                  alt="Volterra"
                  width={28}
                  height={28}
                  className="w-full h-full"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-semibold text-dark leading-tight">
                  Volterra
                </span>
                <span className="text-sm text-dark/60 leading-tight">
                  Kundeportal
                </span>
              </div>
            </div>
          </div>

          {/* Title */}
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-dark mb-2">
              Logg inn på kundeportalen
            </h1>
            <p className="text-dark/60">
              Få tilgang til informasjon om ditt ladeanlegg
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">E-post</Label>
              <Input
                id="email"
                type="email"
                placeholder="din@epost.no"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Passord</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-12 pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-dark/60 hover:text-dark transition-colors"
                  aria-label={showPassword ? "Skjul passord" : "Vis passord"}
                  aria-pressed={showPassword}
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <Eye className="w-5 h-5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="flex items-center gap-2 p-3 bg-red-50 text-red-700 rounded-lg text-sm"
              >
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </motion.div>
            )}

            <Button
              type="submit"
              className="w-full h-12 bg-dark hover:bg-dark/90"
              disabled={isLoading}
            >
              {isLoading ? "Logger inn..." : "Logg inn"}
            </Button>
          </form>

          {/* Demo credentials */}
          <div className="mt-8 pt-6 border-t border-snow">
            <div className="bg-muted/10 rounded-xl p-4">
              <p className="text-sm font-medium text-dark mb-3">
                Demo-innlogging
              </p>
              <div className="space-y-2 text-sm text-dark/60 mb-4">
                <p>
                  <span className="font-medium">E-post:</span>{" "}
                  {demoCredentials.email}
                </p>
                <p>
                  <span className="font-medium">Passord:</span>{" "}
                  {demoCredentials.password}
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                onClick={fillDemoCredentials}
                className="w-full"
              >
                Bruk demo-innlogging
              </Button>
            </div>
          </div>

          {/* Footer note */}
          <p className="mt-6 text-center text-xs text-dark/60">
            Dette er en demonstrasjonsportal med simulerte data.
            <br />
            Ingen ekte brukerdata behandles.
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default function PortalLoginPage() {
  return <LoginForm />;
}
