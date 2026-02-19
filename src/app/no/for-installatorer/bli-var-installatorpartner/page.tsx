import { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { RichTextSection } from "@/components/sections/RichTextSection";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Bli vår installatørpartner | Volterra",
  description:
    "Som installatørpartner får du tilgang til spennende oppdrag og et solid fagmiljø. Vi tilbyr konkurransedyktige betingelser og god oppfølging.",
};

export default function BliVarInstallatorpartnerPage() {
  return (
    <>
      <PageHero
        title="Bli vår installatørpartner"
        text="Som installatørpartner får du tilgang til spennende oppdrag og et solid fagmiljø. Vi tilbyr konkurransedyktige betingelser og god oppfølging."
        image="https://cdn.sanity.io/images/your-sanity-project/production/fb98c2b09484c762f63e254b9997b37517c98442-1280x853.jpg?fit=clip&auto=format"
        imageAlt="Installatører på jobb"
        theme="sea"
      />

      <RichTextSection theme="alabaster">
        <h2>Hvorfor bli partner med Volterra?</h2>
        <p className="mb-6">
          Volterra er en av Norges ledende aktører innen elbillading for
          borettslag og sameier. Vi er i stadig vekst og søker dyktige
          installatører over hele landet.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          <div>
            <h3 className="text-xl mb-3">Stabile oppdrag</h3>
            <p>
              Vi har en jevn strøm av oppdrag over hele Norge, noe som gir deg
              forutsigbarhet.
            </p>
          </div>
          <div>
            <h3 className="text-xl mb-3">God oppfølging</h3>
            <p>
              Du får tett oppfølging og støtte fra vårt team gjennom hele
              prosessen.
            </p>
          </div>
          <div>
            <h3 className="text-xl mb-3">Konkurransedyktige betingelser</h3>
            <p>
              Vi tilbyr gode betingelser og rask betaling for utført arbeid.
            </p>
          </div>
          <div>
            <h3 className="text-xl mb-3">Faglig utvikling</h3>
            <p>
              Få tilgang til opplæring og hold deg oppdatert på den nyeste
              teknologien.
            </p>
          </div>
        </div>
      </RichTextSection>

      <section
        className="py-16 md:py-24"
        style={{
          backgroundColor: "oklch(95.73% 0.046 113.88)",
          color: "oklch(20.87% 0.085 357.72)",
        }}
      >
        <div className="mx-auto max-w-[1120px] px-5">
          <h2 className="mb-6">Krav til installatørpartnere</h2>
          <ul className="list-disc pl-6 space-y-3">
            <li>Godkjent elektroinstallatør med nødvendige sertifiseringer</li>
            <li>
              Erfaring med installasjon av ladestasjoner (ønskelig, men ikke
              påkrevd)
            </li>
            <li>Kapasitet til å ta på seg oppdrag i ditt område</li>
            <li>Fokus på kvalitet og kundetilfredshet</li>
            <li>Gyldig forsikring og HMS-dokumentasjon</li>
          </ul>
        </div>
      </section>

      <RichTextSection theme="alabaster">
        <h2>Interessert?</h2>
        <p className="mb-8">
          Ta kontakt med oss så forteller vi mer om hvordan du kan bli en del av
          Volterra-teamet.
        </p>

        <Link
          href="/no/kontaktskjema"
          className="inline-flex items-center gap-2 px-6 py-3 rounded font-medium transition-all hover:opacity-90"
          style={{
            backgroundColor: "oklch(34.43% 0.058 218.13)",
            color: "white",
          }}
        >
          Kontakt oss
          <ArrowRight size="1rem" />
        </Link>
      </RichTextSection>
    </>
  );
}
