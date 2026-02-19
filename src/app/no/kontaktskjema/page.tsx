import { Metadata } from "next";
import { MultiStepForm } from "@/components/sections/MultiStepForm";

export const metadata: Metadata = {
  title: "Kontaktskjema | Volterra",
  description: "Kontakt oss for å få et skreddersydd tilbud på elbillading til ditt borettslag eller sameie.",
};

export default function KontaktskjemaPage() {
  return (
    <section className="py-20 md:py-28 bg-light min-h-screen">
      <div className="container mx-auto px-5">
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-dark mb-4 tracking-tight">
            Kontakt oss
          </h1>
          <p className="text-xl text-dark/70 leading-relaxed">
            Fyll ut skjemaet under for å få et skreddersydd tilbud på elbillading
            til ditt borettslag eller sameie.
          </p>
        </div>

        <MultiStepForm />
      </div>
    </section>
  );
}
