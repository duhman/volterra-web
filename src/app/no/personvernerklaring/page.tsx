import { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { RichTextSection } from "@/components/sections/RichTextSection";

export const metadata: Metadata = {
  title: "Personvernerklæring | Volterra",
  description: "Les om hvordan Volterra behandler dine personopplysninger.",
};

export default function PersonvernerklaringPage() {
  return (
    <>
      <PageHero
        title="Personvernerklæring"
        text="Les om hvordan Volterra behandler dine personopplysninger."
        theme="sea"
        compact
      />

      <RichTextSection theme="alabaster">
        <h2>Behandling av personopplysninger</h2>
        <p className="mb-6">
          Volterra AS er behandlingsansvarlig for personopplysninger som samles inn i forbindelse med våre tjenester. Vi er opptatt av å beskytte ditt personvern og behandler alle personopplysninger i samsvar med gjeldende personvernlovgivning.
        </p>

        <h3>Hvilke opplysninger samler vi inn?</h3>
        <p className="mb-6">
          Vi samler inn opplysninger som er nødvendige for å levere våre tjenester, inkludert:
        </p>
        <ul className="list-disc pl-6 space-y-2 mb-6">
          <li>Kontaktinformasjon (navn, e-post, telefonnummer, adresse)</li>
          <li>Betalingsinformasjon</li>
          <li>Informasjon om ladeforbruk</li>
          <li>Teknisk informasjon om ladestasjon</li>
        </ul>

        <h3>Hvorfor samler vi inn opplysninger?</h3>
        <p className="mb-6">
          Vi bruker personopplysninger for å:
        </p>
        <ul className="list-disc pl-6 space-y-2 mb-6">
          <li>Levere og administrere våre ladetjenester</li>
          <li>Fakturere for bruk av tjenestene</li>
          <li>Gi kundesupport</li>
          <li>Forbedre våre tjenester</li>
          <li>Oppfylle lovpålagte krav</li>
        </ul>

        <h3>Dine rettigheter</h3>
        <p className="mb-6">
          Du har rett til å:
        </p>
        <ul className="list-disc pl-6 space-y-2 mb-6">
          <li>Be om innsyn i dine personopplysninger</li>
          <li>Be om retting av uriktige opplysninger</li>
          <li>Be om sletting av opplysninger</li>
          <li>Protestere mot behandling</li>
          <li>Be om dataportabilitet</li>
        </ul>

        <h3>Kontakt oss</h3>
        <p>
          Har du spørsmål om vår behandling av personopplysninger, kan du kontakte oss på{" "}
          <a href="mailto:post@volterra.example.com" className="underline">post@volterra.example.com</a>.
        </p>
      </RichTextSection>
    </>
  );
}
