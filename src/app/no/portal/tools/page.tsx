"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Presentation, ArrowRight } from "lucide-react";

const tools = [
  {
    id: "presentation-generator",
    name: "Presentasjonsgenerator",
    description:
      "Generer AI-drevne presentasjoner fra tekst og interne datakilder",
    icon: Presentation,
    href: "/no/portal/tools/presentation-generator",
    status: "active" as const,
  },
];

export default function ToolsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-2"
      >
        <h1 className="text-2xl lg:text-3xl font-bold text-dark">
          Verktøy
        </h1>
        <p className="text-gallery">
          AI-drevne verktøy for å effektivisere arbeidet ditt
        </p>
      </motion.div>

      {/* Tools Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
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
                         hover:border-sea/30 hover:shadow-lg transition-all duration-200"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-sea/10 flex items-center justify-center">
                  <tool.icon className="w-6 h-6 text-sea" />
                </div>
                <ArrowRight className="w-5 h-5 text-gallery group-hover:text-sea transition-colors" />
              </div>
              <h3 className="text-lg font-semibold text-dark mb-2">
                {tool.name}
              </h3>
              <p className="text-sm text-gallery">{tool.description}</p>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
