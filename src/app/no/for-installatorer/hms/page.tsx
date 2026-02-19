import { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { RichTextSection } from "@/components/sections/RichTextSection";

export const metadata: Metadata = {
  title: "HMS for installatører | Volterra",
  description: "Sikkerhet er vår høyeste prioritet. Her finner du viktig informasjon om HMS-rutiner og krav for installatører.",
};

export default function HMSPage() {
  return (
    <>
      <PageHero
        title="HMS for installatører"
        text="Sikkerhet er vår høyeste prioritet. Her finner du viktig informasjon om HMS-rutiner og krav."
        theme="sea"
        compact
      />

      <RichTextSection theme="alabaster">
        <h2>Sikkerhet først</h2>
        <p className="mb-6">
          Hos Volterra er sikkerhet alltid førsteprioritet. Alle våre installatørpartnere må følge strenge HMS-rutiner for å sikre trygge arbeidsforhold.
        </p>

        <h3>Krav til HMS-dokumentasjon</h3>
        <ul className="list-disc pl-6 space-y-2 mb-6">
          <li>Gyldig HMS-kort</li>
          <li>Dokumentert sikkerhetsopplæring</li>
          <li>Risikovurdering for hvert oppdrag</li>
          <li>Sikker jobb-analyse (SJA) ved behov</li>
        </ul>

        <h3>Verneutstyr</h3>
        <p className="mb-4">Følgende verneutstyr skal alltid brukes ved installasjon:</p>
        <ul className="list-disc pl-6 space-y-2 mb-6">
          <li>Vernesko</li>
          <li>Vernehansker ved elektrisk arbeid</li>
          <li>Hjelm ved arbeid i områder med fallende gjenstander</li>
          <li>Synlighetsklær ved arbeid i trafikkerte områder</li>
        </ul>
      </RichTextSection>

      <section className="py-16 md:py-24" style={{ backgroundColor: 'oklch(95.73% 0.046 113.88)', color: 'oklch(20.87% 0.085 357.72)' }}>
        <div className="mx-auto max-w-[1120px] px-5">
          <h2 className="mb-6">Rapportering av avvik</h2>
          <p className="mb-6">
            Alle avvik, nestenulykker og farlige forhold skal rapporteres umiddelbart. Dette er viktig for å forebygge ulykker og forbedre våre rutiner.
          </p>
          <p>
            Kontakt oss på <a href="mailto:post@volterra.example.com" className="underline">post@volterra.example.com</a> for å rapportere avvik eller ved spørsmål om HMS.
          </p>
        </div>
      </section>
    </>
  );
}
