"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Lock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const TOOLS_AUTH_KEY = "volterra-tools-authenticated";
const CORRECT_PASSWORD = "change-me-in-production";

interface ToolsAuthGateProps {
  children: React.ReactNode;
}

export function ToolsAuthGate({ children }: ToolsAuthGateProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    // Check if already authenticated
    const authenticated = localStorage.getItem(TOOLS_AUTH_KEY) === "true";
    setIsAuthenticated(authenticated);
    setIsLoading(false);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password === CORRECT_PASSWORD) {
      localStorage.setItem(TOOLS_AUTH_KEY, "true");
      setIsAuthenticated(true);
    } else {
      setError("Feil passord. Prøv igjen.");
      setPassword("");
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-snow flex items-center justify-center">
        <div className="animate-pulse text-muted">Laster...</div>
      </div>
    );
  }

  if (isAuthenticated) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-snow flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="bg-white rounded-2xl border border-gallery/30 p-8 shadow-lg">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-2xl bg-accent/20 flex items-center justify-center">
              <Lock className="w-8 h-8 text-woodland" />
            </div>
          </div>

          <h1 className="text-2xl font-bold text-dark text-center mb-2">
            AI-verktøy
          </h1>
          <p className="text-muted text-center mb-8">
            Skriv inn passord for å få tilgang
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Passord"
                autoFocus
                className="w-full px-4 py-3 rounded-xl border border-gallery/30 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none"
              />
            </div>

            {error && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-red-600 text-sm text-center"
              >
                {error}
              </motion.p>
            )}

            <Button
              type="submit"
              disabled={!password.trim()}
              className="w-full py-3 bg-accent text-dark hover:brightness-95 disabled:opacity-50"
            >
              Logg inn
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
