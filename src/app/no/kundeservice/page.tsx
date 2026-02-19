import { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { RichTextSection } from "@/components/sections/RichTextSection";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { LinkBlock } from "@/components/sections/LinkBlock";
import { Mail, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Kundeservice | Volterra",
  description:
    "Vi er her for å hjelpe deg. Her har vi samlet spørsmålene vi oftest får.",
};

const faqItems = [
  {
    question: "Kan vi bruke Norgespris for strøm i fellesområdene?",
    answer:
      "Ja, det kan dere. Boligselskapet må da selv avtale dette direkte med strømleverandøren. Når avtalen om Norgespris er på plass, må dere gi oss beskjed. Vi endrer da prisen fra dynamisk til fast for det aktuelle målepunktet / lokasjonen.",
  },
  {
    question: "Må jeg ha abonnement for å kunne lade?",
    answer:
      "Ja, du må ha et aktivt ladeabonnement hos Volterra for å kunne lade. Bestilling av ladestasjon og/eller abonnement gjøres ved å søke opp ditt borettslag i vår bestillingsportal.",
  },
  {
    question: "Jeg skal flytte. Kan jeg ta med ladeboksen?",
    answer:
      "Hvis du har kjøpt ladestasjonen er den til din odel og eie. Om du flytter kan du la den følge leiligheten og innregnes i den totale salgsverdien, eller så kan du ta den med deg. Dersom du ønsker å ta den med deg, vær klar over at fastmontert ladestasjon forventes å følge leiligheten.",
  },
  {
    question: "Må jeg bruke appen til å starte og stoppe lading hver økt?",
    answer:
      "Nei, det finnes flere måter å starte/stoppe lading på. Du kan bruke appen, RFID-brikke, eller automatisk start avhengig av oppsett.",
  },
  {
    question:
      "Jeg har ikke internett dekning i garasjen, hvordan starter jeg lading?",
    answer:
      "Det finnes flere måter å starte/stoppe lading for deg som ikke har internettdekning i garasjen, inkludert RFID-brikke og offline-modus.",
  },
  {
    question: "Hvordan kan flere i husstanden bruke den samme laderen?",
    answer:
      "Det er flere måter å dele laderen på. Kontakt kundeservice for mer informasjon om hvordan du setter opp deling.",
  },
  {
    question: "Hvordan kan jeg si opp abonnementet mitt hvis jeg skal flytte?",
    answer:
      "Når en eksisterende ladestasjon skal overtas eller overføres, må den nåværende eieren først avslutte/si opp abonnementet slik at laderen åpnes opp for overtakelse av andre. Den nåværende eieren sier opp gjennom Volterra-appen: Velg menyikonet øverst i venstre hjørne, velg Administrer Abonnement, og deretter Avslutt abonnement.",
  },
  {
    question:
      "Borettslaget/sameiet mitt har inngått avtale med Volterra. Må jeg bestille ladeabonnement nå?",
    answer:
      "Nei, du kan når som helst bestille ladestasjon på våre nettsider. Merk at du også må bestille et ladeabonnement hos oss. Etter bestillingen er mottatt, vil en installatør ta direkte kontakt med deg for å avtale ettermontering innen 15 virkedager.",
  },
  {
    question: "Må jeg ha RFID-brikke for å lade?",
    answer:
      "Nei, det vanligste er å bruke Volterra-appen til å starte/stoppe lading. Det finnes også andre alternativer som RFID-brikke.",
  },
  {
    question: "Hva er oppstartskostnad?",
    answer:
      "Oppstartskostnaden er en kostnad som trekkes fra bankkontoen din når du aktiverer ladeabonnementet ditt. Dette skjer etter at du har bestilt på nettsiden og deretter lagt inn betalingskortet ditt i Volterra-appen. Om du må betale en oppstartskostnad avhenger av flere faktorer, men dette vil være tydelig ved bestilling.",
  },
  {
    question: "Er det etableringsgebyr ved montering av lader?",
    answer: "Se priser for ditt boligselskap i vår bestillingsportal.",
  },
  {
    question: "Hvordan bestiller jeg RFID-brikke (ladebrikke)?",
    answer: "Du kan bestille RFID-brikke via kontaktskjemaet på kundeservice.",
  },
];

export default function KundeservicePage() {
  return (
    <>
      <PageHero
        title="Support"
        text="Vi er her for å hjelpe deg. I seksjonen under har vi samlet spørsmålene vi oftest får. Velg mellom å bruke søkefeltet eller velg blant kategoriene du ser under."
        theme="sea"
        compact
      />

      <RichTextSection theme="alabaster">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          <LinkBlock
            href="/no/for-styret/for-deg-som-allerede-er-kunde"
            title="For styret"
            description="Informasjon og ressurser for styremedlemmer"
            theme="sea"
          />
          <LinkBlock
            href="/no/for-beboere"
            title="For beboere"
            description="Informasjon om lading og abonnement"
            theme="sea"
          />
        </div>

        <div className="text-center mb-12">
          <h2 className="mb-4 text-3xl md:text-4xl">Ofte stilte spørsmål</h2>
          <p className="opacity-80 max-w-2xl mx-auto text-lg md:text-xl leading-relaxed">
            Her har vi samlet spørsmål og svar som kan være nyttige for nye og
            eksisterende kunder.
          </p>
        </div>

        <FAQAccordion items={faqItems} />
      </RichTextSection>

      <section
        className="py-24"
        style={{
          backgroundColor: "oklch(95.73% 0.046 113.88)",
          color: "oklch(20.87% 0.085 357.72)",
        }}
      >
        <div className="mx-auto max-w-[1120px] px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="mb-6 text-3xl md:text-4xl">
                Kontakt kundeservice
              </h2>
              <p className="mb-8 text-xl md:text-2xl opacity-80 leading-relaxed">
                Fant du ikke svar på ofte stilte spørsmål? Send oss en
                henvendelse, så svarer vi innen 3 virkedager.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6">
              <div className="bg-white/50 backdrop-blur-sm p-8 rounded-2xl border border-white/20 hover:bg-white/80 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white rounded-full text-dark">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold mb-2">
                      E-post
                    </h3>
                    <a
                      href="mailto:post@volterra.example.com"
                      className="text-xl md:text-2xl underline hover:text-sea transition-colors"
                    >
                      post@volterra.example.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-white/50 backdrop-blur-sm p-8 rounded-2xl border border-white/20 hover:bg-white/80 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white rounded-full text-dark">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold mb-2">
                      Adresse
                    </h3>
                    <a
                      href="#"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xl md:text-2xl underline hover:text-sea transition-colors"
                    >
                      123 Example Street, City
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
