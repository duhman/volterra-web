import { Metadata } from "next";
import { MediaAndTextLadder } from "@/components/sections/MediaAndTextLadder";
import { PageHero } from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "For beboere | Volterra",
  description:
    "Har ditt borettslag elbillading fra Volterra? På denne siden finner du en oversikt over våre tjenester for deg som ønsker å lade i ditt borettslag.",
};

export default function ForBeboerePage() {
  return (
    <>
      <PageHero
        title="For beboere"
        text="Har ditt borettslag elbillading fra Volterra? Her finner du oversikt over våre tjenester for deg som ønsker å lade, informasjon om priser og bestilling."
        image="https://cdn.sanity.io/images/your-sanity-project/production/c407d7bf05183297463dcc774238436777d1ffec-1200x800.jpg?fit=clip&auto=format"
        imageAlt="Elbil lading i borettslag"
        theme="sea"
        compact
      />

      <MediaAndTextLadder
        theme="alabaster"
        rows={[
          {
            title: "Bestill lading",
            text: "Se eksakt pris og bestill elbillading i ditt borettslag. Søk opp ditt boligselskap for å komme i gang.",
            image:
              "https://cdn.sanity.io/images/your-sanity-project/production/768fe6b5feaeeb9fa3ba3c9ce80e1ab8bf3de57c-1200x800.jpg?fit=clip&auto=format",
            imageAlt: "Foto av moderne bolighus i ett borettslag",
            buttonText: "Bestill her",
            buttonHref: "/no/drivers/onboarding",
          },
          {
            title: "Priser og ladeabonnement",
            text: "Lurer du på hva det koster? Se priser for ladeabonnement og priseksempler for ulike behov.",
            image:
              "https://cdn.sanity.io/images/your-sanity-project/production/9426aec03fb42aec756a501bf6ee6ed899b80892-1200x800.jpg?fit=clip&auto=format",
            imageAlt: "Foto av familie som pakker elbilen",
            buttonText: "Se priser",
            buttonHref: "/no/for-beboere/ladeabonnement-elbil",
          },
        ]}
      />
    </>
  );
}
