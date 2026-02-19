import { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { RichTextSection } from "@/components/sections/RichTextSection";
import { SalesRepCard } from "@/components/sections/SalesRepCard";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Installere ladeanlegg og elbilladere | Volterra",
  description:
    "Vi hjelper deg med installasjon av nytt ladeanlegg i ditt borettslag eller sameie. Fra planlegging til ferdig installasjon.",
};

export default function InstallereElbilladerePage() {
  return (
    <>
      <PageHero
        title="Installere ladeanlegg og elbilladere"
        text="Vi hjelper deg med installasjon av nytt ladeanlegg i ditt borettslag eller sameie. Fra planlegging til ferdig installasjon - vi tar oss av alt."
        image="https://cdn.sanity.io/images/your-sanity-project/production/fb98c2b09484c762f63e254b9997b37517c98442-1280x853.jpg?fit=clip&auto=format"
        imageAlt="Installatører på jobb"
        theme="sea"
        compact
      />

      <RichTextSection theme="alabaster">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Slik fungerer installasjonen
          </h2>
          <p className="text-xl opacity-80 max-w-3xl mx-auto">
            Volterra har lang erfaring med å installere ladeanlegg i borettslag
            og sameier over hele Norge. Vi sørger for en profesjonell og trygg
            prosess.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            {
              step: 1,
              title: "Kontakt oss",
              desc: "Send inn en forespørsel så tar vi kontakt for en uforpliktende samtale.",
            },
            {
              step: 2,
              title: "Befaring",
              desc: "Vi kommer på befaring for å kartlegge behov og tekniske muligheter.",
            },
            {
              step: 3,
              title: "Tilbud",
              desc: "Dere mottar et skreddersydd tilbud basert på deres behov.",
            },
            {
              step: 4,
              title: "Installasjon",
              desc: "Våre sertifiserte installatører utfører jobben profesjonelt.",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="relative p-8 rounded-2xl bg-white border border-gray-100 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className="text-5xl font-bold text-sea/20 absolute top-4 right-4">
                {item.step}
              </div>
              <h3 className="text-xl font-bold mb-3 relative z-10">
                {item.title}
              </h3>
              <p className="text-dark/70 relative z-10">{item.desc}</p>
            </div>
          ))}
        </div>
      </RichTextSection>

      <section className="py-24 bg-dark text-white">
        <div className="mx-auto max-w-[1120px] px-5">
          <div className="flex flex-col md:flex-row gap-16">
            <div className="md:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Hva er inkludert?
              </h2>
              <p className="text-lg opacity-80 mb-8">
                Vi leverer en komplett løsning som sikrer at anlegget er trygt,
                lovlig og klart til bruk.
              </p>
              <Link
                href="/no/kontaktskjema"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-dark rounded-xl font-bold hover:bg-gray-100 transition-colors"
              >
                Få et uforpliktende tilbud
                <ArrowRight size={20} />
              </Link>
            </div>

            <div className="md:w-1/2 grid grid-cols-1 gap-6">
              {[
                "Prosjektering og planlegging",
                "Nødvendige søknader og godkjenninger",
                "Profesjonell installasjon av sertifiserte elektrikere",
                "Kvalitetssikring og testing",
                "Opplæring av styret",
                "Dokumentasjon og samsvarserklæring",
                "Garanti på arbeid og utstyr",
                "Oppfølging etter installasjon",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <CheckCircle2 className="text-sea flex-shrink-0 mt-1" />
                  <span className="font-medium text-lg">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SalesRepCard
        image="https://cdn.sanity.io/images/your-sanity-project/production/f19255cef8c2e1503fd78464b8fc01b425a20d8f-1280x1280.jpg?fit=clip&auto=format"
        imageAlt="Foto av laderådgiver i Volterra"
        title="Klar for å komme i gang?"
        description="Vi hjelper deg med å finne den beste ladeløsningen for ditt borettslag eller sameie."
        buttonText="Kontakt oss"
        buttonHref="/no/kontaktskjema"
        theme="tusk"
      />
    </>
  );
}
