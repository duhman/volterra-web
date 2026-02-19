"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Presentation, ArrowRight, ArrowLeft } from "lucide-react";
import { ToolsAuthGate } from "@/components/tools/ToolsAuthGate";

const tools = [
  {
    id: "presentation-generator",
    name: "Presentasjonsgenerator",
    description:
      "Generer AI-drevne presentasjoner fra tekst og interne datakilder",
    icon: Presentation,
    href: "/no/tools/presentation-generator",
  },
];

export default function ToolsPage() {
  return (
    <ToolsAuthGate>
      <div className="min-h-screen bg-snow">
        <div className="max-w-4xl mx-auto px-4 py-12">
          {/* Back link */}
          <Link
            href="/no/om-oss"
            className="inline-flex items-center gap-2 text-sm text-highlight hover:text-highlight/80 transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Tilbake til Om Volterra
          </Link>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-2 mb-8"
          >
            <h1 className="text-3xl lg:text-4xl font-bold text-dark">
              AI-verktøy
            </h1>
            <p className="text-lg text-muted">
              AI-drevne verktøy for å effektivisere arbeidet ditt
            </p>
          </motion.div>

          {/* Tools Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid gap-4 md:grid-cols-2"
          >
            {tools.map((tool, index) => (
              <motion.div
                key={tool.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
              >
                <Link
                  href={tool.href}
                  className="group block p-6 bg-white rounded-2xl border border-gallery/30
                           hover:border-accent/50 hover:shadow-lg transition-all duration-200"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
                      <tool.icon className="w-6 h-6 text-woodland" />
                    </div>
                    <ArrowRight className="w-5 h-5 text-gallery group-hover:text-accent transition-colors" />
                  </div>
                  <h3 className="text-lg font-semibold text-dark mb-2">
                    {tool.name}
                  </h3>
                  <p className="text-sm text-muted">{tool.description}</p>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </ToolsAuthGate>
  );
}
