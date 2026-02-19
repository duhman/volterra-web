import { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { PriceCalculator } from "@/components/sections/PriceCalculator";
import { RichTextSection } from "@/components/sections/RichTextSection";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { SalesRepCard } from "@/components/sections/SalesRepCard";

export const metadata: Metadata = {
  title: "Priskalkulator for elbillading | Volterra",
  description:
    "Sammenlign kostnader for hjemmelading med Volterra versus offentlig lading. Finn ut hvor mye du kan spare ved å lade hjemme.",
};

const pricingFAQ = [
  {
    question: "Hvordan beregnes ladekostnadene?",
    answer:
      "Ladekostnadene beregnes basert på årlig kjørelengde, bilens energiforbruk (kWh per 100 km), strømpris og eventuell abonnementsavgift. Med Volterra betaler du spotpris på strøm uten påslag, pluss en fast månedlig abonnementsavgift.",
  },
  {
    question: "Hva er forskjellen på hjemmelading og offentlig lading?",
    answer:
      "Hjemmelading med Volterra gir deg tilgang til din egen ladestasjon med lavere strømpris, ingen ventetid, og full kontroll. Offentlig lading har ofte høyere kWh-priser og kan kreve ekstra abonnementer for de beste prisene.",
  },
  {
    question: "Hvorfor er hjemmelading billigere?",
    answer:
      "Hjemmelading er billigere fordi du betaler spotpris på strøm uten påslag fra en tredjepart. I tillegg unngår du blokkeringsavgifter og kan lade når strømprisen er lavest.",
  },
  {
    question: "Hva påvirker energiforbruket til elbilen min?",
    answer:
      "Energiforbruket påvirkes av bilens størrelse og vekt, kjørestil, temperatur, og type kjøring (bykjøring vs. motorvei). Små biler bruker typisk 15 kWh/100 km, mellomstore 18 kWh/100 km, og store biler rundt 22 kWh/100 km.",
  },
];

export default function PrisElbilladerPage() {
  return (
    <>
      <PageHero
        title="Priskalkulator for elbillading"
        text="Hjemmelading vs. offentlig ladestasjon - finn ut hva som lønner seg for deg!"
        image="https://cdn.sanity.io/images/your-sanity-project/production/9426aec03fb42aec756a501bf6ee6ed899b80892-1200x800.jpg?fit=clip&auto=format"
        imageAlt="Elbil som lades hjemme"
        theme="sea"
        compact
      />

      <PriceCalculator />

      <RichTextSection theme="alabaster">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-dark">
            Hvorfor lønner det seg å lade hjemme?
          </h2>
          <p className="text-lg md:text-xl text-dark/80 leading-relaxed mb-8">
            Med Volterra får du en egen ladestasjon hjemme som lar deg lade
            elbilen når det passer deg best. Du betaler kun for strømmen du
            bruker - uten påslag. Det betyr lavere kostnader og mer kontroll.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="p-6 bg-white rounded-2xl shadow-lg border border-gray-100">
              <div className="text-4xl font-bold text-sea mb-2">0 kr</div>
              <p className="text-dark/70">Påslag på strøm</p>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow-lg border border-gray-100">
              <div className="text-4xl font-bold text-sea mb-2">24/7</div>
              <p className="text-dark/70">Tilgang til lading</p>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow-lg border border-gray-100">
              <div className="text-4xl font-bold text-sea mb-2">22 kW</div>
              <p className="text-dark/70">Ladekapasitet</p>
            </div>
          </div>
        </div>
      </RichTextSection>

      <FAQAccordion
        items={pricingFAQ}
        title="Vanlige spørsmål om ladekostnader"
      />

      <SalesRepCard
        image="https://cdn.sanity.io/images/your-sanity-project/production/f19255cef8c2e1503fd78464b8fc01b425a20d8f-1280x1280.jpg?fit=clip&auto=format"
        imageAlt="Foto av laderådgiver i Volterra"
        title="Vil du vite mer om våre priser?"
        description="Kontakt oss for et skreddersydd pristilbud for ditt borettslag eller sameie. Vi hjelper deg å finne den beste løsningen."
        buttonText="Kontakt oss"
        buttonHref="/no/kontaktskjema"
        theme="tusk"
      />
    </>
  );
}
