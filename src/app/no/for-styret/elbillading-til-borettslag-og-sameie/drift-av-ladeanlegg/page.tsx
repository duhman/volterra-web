import { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { RichTextSection } from "@/components/sections/RichTextSection";
import { BentoGrid } from "@/components/sections/BentoGrid";
import { SalesRepCard } from "@/components/sections/SalesRepCard";
import { Settings, Wrench, Users, BatteryCharging } from "lucide-react";

export const metadata: Metadata = {
  title: "Administrasjon av eksisterende ladeanlegg | Volterra",
  description:
    "Har dere allerede ladeanlegg? Vi kan ta over administrasjonen og sørge for at alt fungerer optimalt.",
};

export default function DriftAvLadeanleggPage() {
  return (
    <>
      <PageHero
        title="Administrasjon av eksisterende ladeanlegg"
        text="Har dere allerede ladeanlegg? Vi kan ta over administrasjonen og sørge for at alt fungerer optimalt. Volterra tilbyr drift av eksisterende ladeanlegg for borettslag og sameier."
        image="https://cdn.sanity.io/images/your-sanity-project/production/60c2d1a4d628c60295b225bab0e893dc1f86c03e-1280x853.jpg?fit=clip&auto=format"
        imageAlt="Bilde av en mann og en ladeboks"
        theme="sea"
        compact
      />

      <RichTextSection theme="alabaster">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Slik fungerer det
          </h2>
          <p className="text-xl opacity-80 leading-relaxed">
            Administrasjon av ladeanlegget og elbilladerne kan være tidkrevende.
            Heldigvis kan styret og beboerne senke skuldrene; etter å ha signert
            en kontrakt med oss, vil vi frigi mer tid til boligselskapet slik at
            styret og beboerne kan ta seg av andre oppgaver.
          </p>
        </div>

        <BentoGrid
          title="Dette tar vi oss av"
          description="Vi håndterer alt det praktiske slik at dere slipper."
          items={[
            {
              title: "Fakturering",
              description:
                "Innsamling og fakturering av ladeforbruk for alle brukere. Vi håndterer også strømstøtte direkte.",
              icon: <Settings />,
              theme: "dark",
              className: "md:col-span-2",
            },
            {
              title: "24/7 Ladehjelp",
              description:
                "Vi er tilgjengelig døgnet rundt for å hjelpe beboere med lading.",
              icon: <Users />,
              theme: "light",
            },
            {
              title: "Drift & Vedlikehold",
              description:
                "Feilsøking, feilretting og koordinering med underleverandører.",
              icon: <Wrench />,
              theme: "accent",
            },
            {
              title: "Onboarding",
              description:
                "Vi hjelper nye beboere i gang med app og ladebrikke.",
              icon: <BatteryCharging />,
              theme: "light",
              className: "md:col-span-2",
            },
          ]}
        />
      </RichTextSection>

      <SalesRepCard
        image="https://cdn.sanity.io/images/your-sanity-project/production/f19255cef8c2e1503fd78464b8fc01b425a20d8f-1280x1280.jpg?fit=clip&auto=format"
        imageAlt="Foto av laderådgiver i Volterra"
        title="Ønsker dere et tilbud på drift?"
        description="Kontakt oss for en uforpliktende prat om hvordan vi kan ta over driften av deres ladeanlegg."
        buttonText="Få tilbud på drift"
        buttonHref="/no/kontaktskjema"
        theme="sea"
      />
    </>
  );
}
