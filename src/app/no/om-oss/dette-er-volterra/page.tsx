import { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { RichTextSection } from "@/components/sections/RichTextSection";
import { BentoGrid } from "@/components/sections/BentoGrid";
import { SalesRepCard } from "@/components/sections/SalesRepCard";
import { Users, Building2, Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "Dette er Volterra | Volterra",
  description:
    "Vi er spesialister på elbillading i borettslag og sameier. Med over 1800 ladeanlegg og 190 000 parkeringsplasser er vi en av Norges største aktører.",
};

export default function DetteErVolterraPage() {
  return (
    <>
      <PageHero
        title="Dette er Volterra"
        text="Vi er spesialister på elbillading i borettslag og sameier. Med over 1800 ladeanlegg og 190 000 parkeringsplasser er vi en av Norges største aktører innen elbillading for boligselskaper."
        theme="sea"
        image="https://cdn.sanity.io/images/your-sanity-project/production/f19255cef8c2e1503fd78464b8fc01b425a20d8f-1280x1280.jpg?fit=clip&auto=format"
        imageAlt="Volterra team"
        compact
      />

      <RichTextSection theme="alabaster">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-2xl font-medium leading-relaxed mb-8">
            Som en ledende aktør for lading av elbil i Norge, er vårt mål å
            gjøre det enkelt for alle å lade.
          </p>
          <p className="text-lg opacity-80 leading-relaxed">
            Vi tilbyr komplette løsninger for elbillading i borettslag og
            sameier - fra planlegging til installasjon og drift. Med to av
            Norges største kraftkonsern med røtter langt tilbake i tid,
            tilrettelegger Volterra for en trygg elbillading for beboere.
          </p>
        </div>

        <BentoGrid
          title="Volterra i tall"
          description="Vi vokser raskt og leverer lading til stadig flere."
          items={[
            {
              title: "1 800",
              description: "Ladeanlegg i drift over hele landet.",
              icon: <Zap />,
              theme: "dark",
            },
            {
              title: "190 000",
              description: "Parkeringsplasser klargjort for lading.",
              icon: <Building2 />,
              theme: "accent",
            },
            {
              title: "30 000",
              description: "Fornøyde elbileiere lader med oss daglig.",
              icon: <Users />,
              theme: "light",
            },
          ]}
        />
      </RichTextSection>

      <section className="py-24 bg-dark text-white">
        <div className="mx-auto max-w-[1120px] px-5">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            Våre eiere
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/10">
              <h3 className="text-xl font-bold mb-4">
                SUSI Energy Transition Fund
              </h3>
              <p className="opacity-80 leading-relaxed">
                Et ledende europeisk investeringsfond med fokus på bærekraftig
                energi og infrastruktur. De bidrar med kapital og ekspertise for
                å akselerere det grønne skiftet.
              </p>
            </div>
            <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/10">
              <h3 className="text-xl font-bold mb-4">Eviny</h3>
              <p className="opacity-80 leading-relaxed">
                Et av Norges største kraftkonsern med over 100 års erfaring
                innen fornybar energi. De satser stort på elektrifisering og nye
                energiløsninger.
              </p>
            </div>
            <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/10">
              <h3 className="text-xl font-bold mb-4">Hafslund</h3>
              <p className="opacity-80 leading-relaxed">
                Norges største nettselskap med lang tradisjon for å levere strøm
                til norske hjem. De jobber for en effektiv og bærekraftig
                strømforsyning.
              </p>
            </div>
          </div>
        </div>
      </section>

      <SalesRepCard
        image="https://cdn.sanity.io/images/your-sanity-project/production/49fe5b668ca29cae9248d6ff2afc1446f108d65c-1280x854.jpg?fit=clip&auto=format"
        imageAlt="Elbil lading"
        title="Vil du vite mer?"
        description="Les om hvorfor så mange velger Volterra som sin ladepartner."
        buttonText="Hvorfor velge Volterra"
        buttonHref="/no/hvorfor-velge-volterra"
        theme="tusk"
      />
    </>
  );
}
