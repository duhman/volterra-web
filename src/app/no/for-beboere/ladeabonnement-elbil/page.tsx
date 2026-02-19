import { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { RichTextSection } from "@/components/sections/RichTextSection";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { MediaAndTextLadder } from "@/components/sections/MediaAndTextLadder";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Ladeabonnement fra Volterra | Volterra",
  description:
    "Vår modell hjelper deg å holde ladekostnadene dine lave. Se priser og vilkår for ladeabonnement.",
};

const commonFAQ = [
  {
    question: "Hvordan kan jeg bestille ladeabonnement?",
    answer:
      "Søk opp ditt boligselskap i vår bestillingsportal. Der vil du se hvilke ladeløsninger som er tilgjengelig for deg (eie, leie eller felleslader) og hva det koster.",
  },
  {
    question: "Hva er inkludert i abonnementet?",
    answer:
      "Abonnementet gir deg tilgang til ladeanlegget, vår ladeapp, 24/7 kundeservice, og håndtering av betaling og strømstøtte. Vi sørger for at alt fungerer som det skal.",
  },
  {
    question: "Hva koster det å lade?",
    answer:
      "Du betaler for strømmen du bruker (spotpris), nettleie og et lite påslag. I tillegg kommer abonnementsprisen. Strømstøtten trekkes direkte fra regningen din.",
  },
];

export default function LadeabonnementPage() {
  return (
    <>
      <PageHero
        title="Ladeabonnement og priser"
        text="Enkel og oversiktlig lading. Betal for det du bruker, når du bruker det."
        image="https://cdn.sanity.io/images/your-sanity-project/production/9426aec03fb42aec756a501bf6ee6ed899b80892-1200x800.jpg?fit=clip&auto=format"
        imageAlt="Familie som lader elbil"
        theme="sea"
        compact
      />

      <MediaAndTextLadder
        theme="alabaster"
        rows={[
          {
            title: "Full oversikt i appen",
            text: "Med Volterra-appen har du full kontroll over ladeforbruket ditt. Du kan se ladeprisen time for time, starte og stoppe lading, og få oversikt over ladehistorikken din. Strømstøtten trekkes automatisk fra.",
            image:
              "https://cdn.sanity.io/images/your-sanity-project/production/c407d7bf05183297463dcc774238436777d1ffec-1200x800.jpg?fit=clip&auto=format",
            imageAlt: "Volterra app på mobil",
            imagePosition: "right",
          },
          {
            title: "Eie eller leie ladeboks",
            text: "I de fleste borettslag og sameier tilbyr vi valgfrihet mellom å eie eller leie ladeboksen. Leie gir deg en lav inngangspris og inkluderer alt vedlikehold. Eie passer for deg som vil investere i egen boks.",
            image:
              "https://cdn.sanity.io/images/your-sanity-project/production/dbbf7ca42298ae0e46ae271af27d7f98b79bbe64-1280x854.jpg?fit=clip&auto=format",
            imageAlt: "Ladeboks",
            imagePosition: "left",
          },
        ]}
      />

      <section className="py-24 bg-dark text-white">
        <div className="mx-auto max-w-[1120px] px-5">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            Slik kommer du i gang
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/10">
              <div className="text-4xl font-bold text-sea mb-4">1</div>
              <h3 className="text-xl font-bold mb-3">Søk opp boligselskap</h3>
              <p className="opacity-80">
                Finn ditt borettslag eller sameie i vår bestillingsportal.
              </p>
            </div>

            <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/10">
              <div className="text-4xl font-bold text-sea mb-4">2</div>
              <h3 className="text-xl font-bold mb-3">Velg løsning</h3>
              <p className="opacity-80">
                Velg om du vil leie eller eie lader, og bestill abonnement.
              </p>
            </div>

            <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/10">
              <div className="text-4xl font-bold text-sea mb-4">3</div>
              <h3 className="text-xl font-bold mb-3">Last ned appen</h3>
              <p className="opacity-80">
                Logg inn i appen og start ladingen med en gang laderen er
                montert.
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/no/drivers/onboarding"
              className="inline-flex items-center gap-2 px-8 py-4 bg-sea text-white rounded-xl font-bold hover:bg-sea/90 transition-all shadow-lg hover:-translate-y-1"
            >
              Bestill nå
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      <RichTextSection theme="alabaster">
        <h2 className="mb-8">Ofte stilte spørsmål</h2>
        <FAQAccordion items={commonFAQ} />
      </RichTextSection>
    </>
  );
}
