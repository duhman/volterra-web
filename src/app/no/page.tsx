import { Metadata } from "next";
import { ImmersiveHero } from "@/components/sections/ImmersiveHero";
import { NumberBlock } from "@/components/sections/NumberBlock";
import { RichTextSection } from "@/components/sections/RichTextSection";
import { BentoGrid } from "@/components/sections/BentoGrid";
import { SalesRepCard } from "@/components/sections/SalesRepCard";
import { YouTubeVideo } from "@/components/sections/YouTubeVideo";
import { Zap, Shield, Settings, Wallet } from "lucide-react";

export const metadata: Metadata = {
  title: "Elbilladere fra Volterra | Volterra",
  description:
    "Vår løsning krever minimal involvering fra styret. Vi hjelper deg med både installasjon og administrasjon av ladeanlegget. Med oss kan beboerne ta i bruk elbilladerne på en rimelig, problemfri og fremtidsrettet måte.",
};

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <ImmersiveHero
        title="Elbillading i borettslag og sameie"
        subtitle="Enkelt • Trygt • Rettferdig"
        description="Vår løsning krever minimal involvering fra styret. Vi hjelper deg med både installasjon og administrasjon av ladeanlegget. Fremtidsrettet lading for alle."
        imageSrc="https://cdn.sanity.io/images/your-sanity-project/production/22d90070c2da45fa1495c0ec4f3fd38eef4b0b31-628x800.png?fit=clip&auto=format"
        imageAlt="Familie som bruker Volterra ladestasjon"
        theme="light"
        buttons={[
          {
            text: "For styret",
            href: "/no/for-styret",
          },
          {
            text: "For beboere",
            href: "/no/for-beboere",
            variant: "secondary",
          },
        ]}
      />

      {/* Stats Section with Scroll Animation */}
      <NumberBlock
        stats={[
          { value: "1 800", label: "Ladeanlegg i drift" },
          { value: "190 000", label: "Parkeringsplasser klargjort" },
          { value: "30 000", label: "Fornøyde elbileiere" },
        ]}
        theme="castro"
      />

      {/* About Volterra Section - Enhanced Typography */}
      <RichTextSection
        theme="alabaster"
        buttons={[{ text: "Les mer om oss", href: "/no/om-oss" }]}
      >
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-sea font-bold tracking-wider uppercase text-sm mb-4 block">
            Vår Misjon
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-dark">
            Dette er Volterra
          </h2>
          <p className="text-xl md:text-2xl leading-relaxed text-dark/80">
            Som en ledende aktør for lading av elbil i Norge, er vårt mål å
            gjøre det{" "}
            <span className="text-gradient font-bold">
              enkelt for alle å lade.
            </span>
          </p>
        </div>

        <div className="aspect-video relative my-12 rounded-2xl overflow-hidden shadow-2xl transform transition-transform hover:scale-[1.01] duration-500 group">
          <YouTubeVideo
            videoId="gLlM046pp2I"
            title="Volterra - Elbillading i borettslag og sameie"
            thumbnailQuality="maxresdefault"
          />
        </div>

        {/* Digital Experience Section */}
        <div className="mt-16 pt-12 border-t border-daintree/10">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-sea font-bold tracking-wider uppercase text-sm mb-4 block">
              Digital Opplevelse
            </span>
            <h3 className="text-3xl md:text-4xl font-bold mb-6 text-dark">
              Alltid tilgjengelig
            </h3>
            <p className="text-lg leading-relaxed text-dark/80 mb-8">
              Få hjelp når du trenger det med vår AI-assistent – tilgjengelig
              via chat eller tale, døgnet rundt. Utforsk også vår digitale
              kundeportal for enkel oversikt over anlegget, økonomi, og
              ladestatus.
            </p>
            <div className="grid md:grid-cols-2 gap-6 text-left">
              <div className="p-6 bg-white rounded-xl shadow-sm">
                <div className="text-3xl mb-3">💬</div>
                <h4 className="font-bold text-lg text-dark mb-2">
                  24/7 AI Chat
                </h4>
                <p className="text-sm text-dark/70">
                  Chat eller snakk med vår AI-assistent. Få svar på spørsmål om
                  priser, installasjon, og drift – når det passer deg.
                </p>
              </div>
              <div className="p-6 bg-white rounded-xl shadow-sm">
                <div className="text-3xl mb-3">🗺️</div>
                <h4 className="font-bold text-lg text-dark mb-2">
                  Kundeportal
                </h4>
                <p className="text-sm text-dark/70">
                  Interaktivt kart med sanntidsstatus, økonomioppfølging, og
                  brukerstyring. Full oversikt over ladeanlegget ditt.
                </p>
              </div>
            </div>
          </div>
        </div>
      </RichTextSection>

      {/* Value Propositions - Bento Grid */}
      <BentoGrid
        title="Hvorfor velge Volterra?"
        description="Vi skreddersyr løsninger som passer perfekt for ditt borettslag eller sameie."
        items={[
          {
            title: "Eie eller leie - ditt valg",
            description:
              "Velg finansieringsmodellen som passer best for deres økonomi. Full fleksibilitet for fellesskapet.",
            icon: <Wallet />,
            href: "/no/hvorfor-velge-volterra#eie-eller-leie-verdiforslag",
            colSpan: 2,
            theme: "accent",
          },
          {
            title: "Trygg lading",
            description: "Laget for fremtiden med høyeste sikkerhetsstandard.",
            icon: <Shield />,
            href: "/no/hvorfor-velge-volterra#trygg-lading-laget-for-fremtiden",
            theme: "light",
          },
          {
            title: "Vi tar oss av administrasjon",
            description:
              "Slipp styr med fakturering og drift. Vi håndterer alt det praktiske.",
            icon: <Settings />,
            href: "/no/hvorfor-velge-volterra#vi-tar-oss-av-administrasjon",
            theme: "dark",
          },
          {
            title: "Smart lading",
            description:
              "Utnytt kapasiteten best mulig med vår smarte lastbalansering.",
            icon: <Zap />,
            href: "/no/hvorfor-velge-volterra#smart-lading",
            colSpan: 2,
            theme: "light",
          },
        ]}
      />

      {/* Contact CTA */}
      <SalesRepCard
        image="https://cdn.sanity.io/images/your-sanity-project/production/f19255cef8c2e1503fd78464b8fc01b425a20d8f-1280x1280.jpg?fit=clip&auto=format"
        imageAlt="Foto av laderådgiver i Volterra"
        title="Klar for å komme i gang?"
        description="Vi hjelper deg med å finne den beste ladeløsningen for ditt borettslag eller sameie. Kontakt oss for en uforpliktende prat."
        buttonText="Kontakt oss"
        buttonHref="/no/for-styret/kontaktskjema"
        theme="tusk"
      />
    </>
  );
}
