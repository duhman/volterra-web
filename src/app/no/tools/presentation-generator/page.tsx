"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Presentation,
  Loader2,
  ExternalLink,
  FileText,
  MessageSquare,
  Code,
  Globe,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ToolsAuthGate } from "@/components/tools/ToolsAuthGate";

type TemplateType =
  | "pitch-deck"
  | "product-update"
  | "comparison"
  | "training"
  | "quarterly-review"
  | "sales-deck"
  | "technical-deep-dive"
  | "retrospective";

type ThemeType = "volterra" | "neutral" | "dark" | "minimal";

type SourceType =
  | "volterra-kb"
  | "notion"
  | "codebase"
  | "web"
  | "slack"
  | "hubspot";

const templates: { id: TemplateType; name: string; description: string }[] = [
  {
    id: "pitch-deck",
    name: "Pitch Deck",
    description: "Overbevisende presentasjoner for investorer og stakeholders",
  },
  {
    id: "product-update",
    name: "Produktoppdatering",
    description: "Informer om nye funksjoner og forbedringer",
  },
  {
    id: "comparison",
    name: "Sammenligning",
    description: "Side-ved-side analyse av alternativer",
  },
  {
    id: "training",
    name: "Opplæring",
    description: "Pedagogisk innhold med eksempler",
  },
  {
    id: "quarterly-review",
    name: "Kvartalsrapport",
    description: "Oppsummering av kvartalsresultater",
  },
  {
    id: "sales-deck",
    name: "Salgspresentasjon",
    description: "Kundeorientert presentasjon med verdiforslag",
  },
  {
    id: "technical-deep-dive",
    name: "Teknisk Dypdykk",
    description: "Arkitektur, kode og tekniske detaljer",
  },
  {
    id: "retrospective",
    name: "Retrospektiv",
    description: "Team-retrospektiv med lærdommer",
  },
];

const themes: { id: ThemeType; name: string; color: string }[] = [
  { id: "volterra", name: "Volterra", color: "bg-sea" },
  { id: "neutral", name: "Nøytral", color: "bg-slate-600" },
  { id: "dark", name: "Mørk", color: "bg-zinc-800" },
  { id: "minimal", name: "Minimal", color: "bg-black" },
];

const sources: { id: SourceType; name: string; icon: typeof FileText }[] = [
  { id: "volterra-kb", name: "Kunnskapsbase", icon: FileText },
  { id: "slack", name: "Slack", icon: MessageSquare },
  { id: "hubspot", name: "HubSpot", icon: Sparkles },
  { id: "codebase", name: "Kodebase", icon: Code },
  { id: "web", name: "Web", icon: Globe },
];

interface GenerationResult {
  title: string;
  slideCount: number;
  slidevUrl?: string;
  pdfUrl?: string;
}

export default function PresentationGeneratorPage() {
  const [prompt, setPrompt] = useState("");
  const [template, setTemplate] = useState<TemplateType>("pitch-deck");
  const [theme, setTheme] = useState<ThemeType>("volterra");
  const [selectedSources, setSelectedSources] = useState<SourceType[]>([
    "volterra-kb",
    "web",
  ]);
  const [slideRange, setSlideRange] = useState({ min: 8, max: 12 });
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const toggleSource = (source: SourceType) => {
    setSelectedSources((prev) =>
      prev.includes(source)
        ? prev.filter((s) => s !== source)
        : [...prev, source],
    );
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError("Skriv inn en beskrivelse av presentasjonen");
      return;
    }

    setIsGenerating(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/presentations/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt,
          template,
          theme,
          sources: selectedSources,
          slideCount: slideRange,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Generering feilet");
      }

      const data = await response.json();
      setResult({
        title: data.title,
        slideCount: data.slideCount,
        slidevUrl: data.slidevUrl,
        pdfUrl: data.pdfUrl,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Noe gikk galt");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <ToolsAuthGate>
      <div className="min-h-screen bg-snow">
        <div className="max-w-4xl mx-auto px-4 py-12">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4 mb-8"
          >
            <Link
              href="/no/tools"
              className="inline-flex items-center gap-2 text-sm text-highlight hover:text-highlight/80 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Tilbake til verktøy
            </Link>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
                <Presentation className="w-6 h-6 text-woodland" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-dark">
                  Presentasjonsgenerator
                </h1>
                <p className="text-muted">
                  Generer profesjonelle presentasjoner med AI
                </p>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-6"
          >
            {/* Prompt */}
            <div className="bg-white rounded-2xl border border-gallery/30 p-6 space-y-4">
              <label className="block text-sm font-medium text-dark">
                Hva skal presentasjonen handle om?
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="F.eks.: Lag en presentasjon om fordelene med elbillading i borettslag..."
                rows={4}
                className="w-full px-4 py-3 rounded-xl border border-gallery/30 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none resize-none"
              />
            </div>

            {/* Template Selection */}
            <div className="bg-white rounded-2xl border border-gallery/30 p-6 space-y-4">
              <label className="block text-sm font-medium text-dark">
                Mal
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {templates.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTemplate(t.id)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      template === t.id
                        ? "border-accent bg-accent/10 ring-2 ring-accent/20"
                        : "border-gallery/30 hover:border-accent/30"
                    }`}
                  >
                    <span className="text-sm font-medium text-dark block">
                      {t.name}
                    </span>
                    <span className="text-xs text-muted line-clamp-2">
                      {t.description}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Theme Selection */}
            <div className="bg-white rounded-2xl border border-gallery/30 p-6 space-y-4">
              <label className="block text-sm font-medium text-dark">
                Tema
              </label>
              <div className="flex flex-wrap gap-3">
                {themes.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTheme(t.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all ${
                      theme === t.id
                        ? "border-accent bg-accent/10 ring-2 ring-accent/20"
                        : "border-gallery/30 hover:border-accent/30"
                    }`}
                  >
                    <div className={`w-4 h-4 rounded-full ${t.color}`} />
                    <span className="text-sm font-medium text-dark">
                      {t.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Sources */}
            <div className="bg-white rounded-2xl border border-gallery/30 p-6 space-y-4">
              <label className="block text-sm font-medium text-dark">
                Datakilder
              </label>
              <div className="flex flex-wrap gap-3">
                {sources.map((s) => {
                  const isSelected = selectedSources.includes(s.id);
                  return (
                    <button
                      key={s.id}
                      onClick={() => toggleSource(s.id)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all ${
                        isSelected
                          ? "border-accent bg-accent/10 ring-2 ring-accent/20"
                          : "border-gallery/30 hover:border-accent/30"
                      }`}
                    >
                      <s.icon className="w-4 h-4 text-muted" />
                      <span className="text-sm font-medium text-dark">
                        {s.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Slide Count */}
            <div className="bg-white rounded-2xl border border-gallery/30 p-6 space-y-4">
              <label className="block text-sm font-medium text-dark">
                Antall slides: {slideRange.min}-{slideRange.max}
              </label>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min={4}
                  max={20}
                  value={slideRange.min}
                  onChange={(e) =>
                    setSlideRange((prev) => ({
                      ...prev,
                      min: Math.min(Number(e.target.value), prev.max - 2),
                    }))
                  }
                  className="flex-1"
                />
                <span className="text-sm text-muted">til</span>
                <input
                  type="range"
                  min={4}
                  max={20}
                  value={slideRange.max}
                  onChange={(e) =>
                    setSlideRange((prev) => ({
                      ...prev,
                      max: Math.max(Number(e.target.value), prev.min + 2),
                    }))
                  }
                  className="flex-1"
                />
              </div>
            </div>

            {/* Error */}
            {error && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl"
              >
                {error}
              </motion.div>
            )}

            {/* Generate Button */}
            <Button
              onClick={handleGenerate}
              disabled={isGenerating || !prompt.trim()}
              className="w-full py-6 text-lg bg-accent text-dark hover:brightness-95 disabled:opacity-50"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Genererer presentasjon...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 mr-2" />
                  Generer presentasjon
                </>
              )}
            </Button>

            {/* Result */}
            {result && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-green-50 border border-green-200 rounded-2xl p-6 space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                    <Presentation className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-green-800">
                      {result.title}
                    </h3>
                    <p className="text-sm text-green-600">
                      {result.slideCount} slides generert
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  {result.slidevUrl && (
                    <a
                      href={result.slidevUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Åpne i Slidev
                    </a>
                  )}
                  {result.pdfUrl && (
                    <a
                      href={result.pdfUrl}
                      download
                      className="flex items-center gap-2 px-4 py-2 border border-green-600 text-green-600 rounded-lg hover:bg-green-50 transition-colors"
                    >
                      <FileText className="w-4 h-4" />
                      Last ned PDF
                    </a>
                  )}
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </ToolsAuthGate>
  );
}
