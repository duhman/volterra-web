import { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { RichTextSection } from "@/components/sections/RichTextSection";
import { LinkBlock } from "@/components/sections/LinkBlock";
import { MediaAndTextLadder } from "@/components/sections/MediaAndTextLadder";
import { SalesRepCard } from "@/components/sections/SalesRepCard";

export const metadata: Metadata = {
  title: "Elbillading til borettslag og sameier | Volterra",
  description:
    "Ansvarlig for elbillading i ditt borettslag eller sameie? Vi er her for å hjelpe deg! Volterra tilbyr både drift av eksisterende ladeanlegg og installasjon av nytt.",
};

export default function ElbilladingPage() {
  return (
    <>
      <PageHero
        title="Elbillading til borettslag og sameier"
        text="Ansvarlig for elbillading i ditt borettslag eller sameie? Vi er her for å hjelpe deg! Volterra tilbyr både drift av eksisterende ladeanlegg for elbilladere og installasjon av nytt."
        image="https://cdn.sanity.io/images/your-sanity-project/production/dbbf7ca42298ae0e46ae271af27d7f98b79bbe64-1280x854.jpg?fit=clip&auto=format"
        imageAlt="En person som holder på en ladekabel tilkoblet en utendørs ladeboks"
        theme="sea"
        compact
      />

      <RichTextSection theme="alabaster">
        <h2 className="text-center mb-8">Hva trenger dere hjelp med?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <LinkBlock
            href="/no/for-styret/elbillading-til-borettslag-og-sameie/drift-av-ladeanlegg"
            title="Administrasjon av ladeanlegg"
            description="Vi tar oss av driften av eksisterende ladeanlegg"
            theme="sea"
          />
          <LinkBlock
            href="/no/for-styret/elbillading-til-borettslag-og-sameie/installere-elbilladere"
            title="Installere nytt ladeanlegg"
            description="Vi hjelper deg med installasjon av nytt ladeanlegg"
            theme="sea"
          />
        </div>
      </RichTextSection>

      <MediaAndTextLadder
        theme="tusk"
        rows={[
          {
            title: "Administrasjon av ladeanlegg og elbilladere",
            text: "Administrasjon av ladeanlegget og elbilladerne kan være tidkrevende. Heldigvis kan styret og beboerne senke skuldrene; etter å ha signert en kontrakt med oss, vil vi frigi mer tid til boligselskapet slik at styret og beboerne kan ta seg av andre oppgaver.",
            image:
              "https://cdn.sanity.io/images/your-sanity-project/production/39f607595f7cf2b9a3c2cc325488e20dad3aafb7-112x126.png?auto=format",
            imageAlt: "Illustrasjon av ladeboks",
            imagePosition: "right",
            buttonText: "Les om drift",
            buttonHref:
              "/no/for-styret/elbillading-til-borettslag-og-sameie/drift-av-ladeanlegg",
          },
          {
            title: "Trygg elbillading laget for fremtiden",
            text: "Volterra har lang erfaring med å levere elbillading til borettslag og sameier over hele Norge, men også internasjonalt. Takket være den nyeste teknologien på markedet, kan vår infrastruktur tilpasse seg kommende elektriske bilmodeller, endrede politiske reguleringer og boligselskapets nye behov rimelig og raskt.",
            image:
              "https://cdn.sanity.io/images/your-sanity-project/production/0eff39577fa573a5f1a5cf3cfe5d72165034153d-161x96.png?auto=format",
            imageAlt: "Illustrasjon av ladekabel",
            imagePosition: "left",
          },
          {
            title: "Eie eller leie ladeanlegg - ditt valg",
            text: "Vi vet at ett alternativ ikke passer for alle. Derfor ønsker vi å tilrettelegge for at styret kan ta eget valg om de ønsker å eie eller leie ladeanlegg i borettslag og sameier. Det samme gjelder beboerne og deres elbillader, uavhengig av hva slags eierform boligselskapet velger for selve ladeanlegget.",
            image:
              "https://cdn.sanity.io/images/your-sanity-project/production/6ae17b9b1f153f3eba01af9cfe740fc8dd42a7cb-176x110.png?auto=format",
            imageAlt: "Illustrasjon av priser",
            imagePosition: "right",
            buttonText: "Les om finansiering",
            buttonHref:
              "/no/hvorfor-velge-volterra#eie-eller-leie-verdiforslag",
          },
        ]}
      />

      <SalesRepCard
        image="https://cdn.sanity.io/images/your-sanity-project/production/f19255cef8c2e1503fd78464b8fc01b425a20d8f-1280x1280.jpg?fit=clip&auto=format"
        imageAlt="Foto av laderådgiver i Volterra"
        title="Klar for å komme i gang?"
        description="For å lette overgangen til elektrisk, tar vi oss av det meste på dine vegne. Du beholder kontrollen mens vi lader bilen."
        buttonText="Kontakt oss for tilbud"
        buttonHref="/no/kontaktskjema"
        theme="sea"
      />
    </>
  );
}
