import { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { RichTextSection } from "@/components/sections/RichTextSection";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Rapportering etter Åpenhetsloven | Volterra",
  description: "Her finner du Volterras redegjørelse for aktsomhetsvurderinger i henhold til Åpenhetsloven.",
};

export default function ApenhetslovenPage() {
  return (
    <>
      <PageHero
        title="Rapportering etter Åpenhetsloven"
        text="Her finner du Volterras redegjørelse for aktsomhetsvurderinger i henhold til Åpenhetsloven."
        theme="sea"
        compact
      />

      <RichTextSection theme="alabaster">
        <h2>Om Åpenhetsloven</h2>
        <p className="mb-6">
          Åpenhetsloven trådte i kraft 1. juli 2022. Lovens formål er å fremme virksomheters respekt for grunnleggende menneskerettigheter og anstendige arbeidsforhold i forbindelse med produksjon av varer og levering av tjenester. Loven skal også sikre allmennheten tilgang til informasjon om hvordan virksomheter håndterer negative konsekvenser på grunnleggende menneskerettigheter og anstendige arbeidsforhold.
        </p>

        <h3>Volterras arbeid med aktsomhetsvurderinger</h3>
        <p className="mb-6">
          I Volterra jobber vi kontinuerlig med å sikre at vår virksomhet, våre leverandørkjeder og forretningspartnere opererer i tråd med internasjonalt anerkjente prinsipper for ansvarlig næringsliv. Vi har etablert rutiner for å gjennomføre aktsomhetsvurderinger for å kartlegge, forebygge, begrense og gjøre rede for håndteringen av risiko for brudd på menneskerettigheter og anstendige arbeidsforhold.
        </p>

        <h3>Årlig redegjørelse</h3>
        <p className="mb-6">
          I henhold til Åpenhetsloven § 5 skal virksomheter som omfattes av loven offentliggjøre en redegjørelse for aktsomhetsvurderingene. Redegjørelsen skal oppdateres og offentliggjøres innen 30. juni hvert år.
        </p>

        <div className="bg-gray-100 p-8 rounded-xl my-8">
          <h4 className="text-xl font-bold mb-4">Last ned rapporter</h4>
          <ul className="space-y-4">
            <li>
              <Link href="#" className="flex items-center gap-2 text-sea hover:underline font-medium">
                <span className="bg-white p-2 rounded shadow-sm">📄</span>
                Redegjørelse for aktsomhetsvurderinger 2024 (PDF)
              </Link>
            </li>
            <li>
              <Link href="#" className="flex items-center gap-2 text-sea hover:underline font-medium">
                <span className="bg-white p-2 rounded shadow-sm">📄</span>
                Redegjørelse for aktsomhetsvurderinger 2023 (PDF)
              </Link>
            </li>
          </ul>
        </div>

        <h3>Kontakt oss</h3>
        <p>
          Har du spørsmål om hvordan Volterra arbeider med Åpenhetsloven, eller ønsker du informasjon om spesifikke forhold? Send oss gjerne en henvendelse på <a href="mailto:post@volterra.example.com" className="underline hover:text-sea">post@volterra.example.com</a>.
        </p>
      </RichTextSection>
    </>
  );
}
