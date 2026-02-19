import { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { RichTextSection } from "@/components/sections/RichTextSection";
import { MediaAndTextLadder } from "@/components/sections/MediaAndTextLadder";
import { SalesRepCard } from "@/components/sections/SalesRepCard";

export const metadata: Metadata = {
  title: "Hvorfor velge Volterra | Volterra",
  description:
    "Nedenfor kan du lese 3 gode grunner til å velge Volterra som din leverandør: Eie eller leie - ditt valg, Trygg lading laget for fremtiden, Vi tar oss av administrasjon.",
};

export default function HvorforVelgeVolterraPage() {
  return (
    <>
      <PageHero
        title="Hvorfor velge Volterra"
        text="Nedenfor kan du lese 3 gode grunner til å velge Volterra som din leverandør."
        image="https://cdn.sanity.io/images/your-sanity-project/production/f7a51bccdc8e4ffa6cdae834e9cec037bce0c095-1280x853.jpg?fit=clip&auto=format"
        imageAlt="4 eldre mennesker på en strand"
        theme="sea"
      />

      <RichTextSection theme="alabaster">
        <ul className="list-disc pl-6 space-y-4 text-xl font-medium max-w-2xl mx-auto">
          <li>
            <a
              href="#eie-eller-leie-verdiforslag"
              className="underline hover:text-sea transition-colors"
            >
              Eie eller leie - ditt valg
            </a>
          </li>
          <li>
            <a
              href="#trygg-lading-laget-for-fremtiden"
              className="underline hover:text-sea transition-colors"
            >
              Trygg lading laget for fremtiden
            </a>
          </li>
          <li>
            <a
              href="#vi-tar-oss-av-administrasjon"
              className="underline hover:text-sea transition-colors"
            >
              Vi tar oss av administrasjon
            </a>
          </li>
        </ul>
      </RichTextSection>

      <div id="eie-eller-leie-verdiforslag">
        <MediaAndTextLadder
          theme="tusk"
          rows={[
            {
              title: "Eie eller leie – ditt valg",
              text: "Vi er opptatt av valgfrihet. Med Volterra som leverandør kan dere velge fritt om borettslaget vil eie eller leie anlegg for elbillader, og det samme gjelder beboerne og deres elbillader. Vi vet at ett alternativ ikke passer for alle. Derfor ønsker vi å tilrettelegge for at styret kan ta eget valg om de ønsker å eie eller leie ladeanlegg.",
              image:
                "https://cdn.sanity.io/images/your-sanity-project/production/800b01022508b848b81914e875b5ac54b139ff72-1280x854.jpg?fit=clip&auto=format",
              imageAlt: "En mann som går i en gate med fargerike hus",
              imagePosition: "right",
            },
            {
              title: "Alle har rett til lading hjemme",
              text: "Bilmarkedet beveger seg raskt mot ladbare biler. Retten til lading av elbil og ladbar hybrid i sameier og borettslag ble lovfestet i januar 2021. Volterra tar lovendringen i betraktning og tilbyr derfor eie eller leie av ladeanlegg og elbilladere. Å ha frihet til å velge gjør det enklere for boligselskapene å imøtekomme lovverket.",
              image:
                "https://cdn.sanity.io/images/your-sanity-project/production/89e4dede39e6f74bc87d5ad8748a685468898810-1280x853.jpg?fit=clip&auto=format",
              imageAlt:
                "Et ektepar som holder rundt hverandre ved kjøkkenbordet",
              imagePosition: "left",
            },
          ]}
        />
      </div>

      <div id="trygg-lading-laget-for-fremtiden">
        <MediaAndTextLadder
          theme="alabaster"
          rows={[
            {
              title: "Trygg lading laget for fremtiden",
              text: "Med Volterra får borettslag og sameier en pålitelig partner for trygg og fremtidsrettet elbillading. Volterra har en lang erfaring med å levere ladeanlegg for elbil for borettslag og sameier i hele Norge, men også internasjonalt.",
              image:
                "https://cdn.sanity.io/images/your-sanity-project/production/5ca54b5f51933db68bf74c07b7436359fc57ba7c-1280x853.jpg?fit=clip&auto=format",
              imageAlt: "Et barn som holder rundt en hund i bilen",
              imagePosition: "right",
            },
            {
              title: "Inn i fremtiden med ny teknologi",
              text: "I dag administrerer Volterra over 170 000 parkeringsplasser i Europa og drifter over 1 800 ladeanlegg. Takket være den nyeste teknologien på markedet, kan vår infrastruktur tilpasse seg kommende elektriske bilmodeller, endrede politiske reguleringer og boligselskapets nye behov rimelig og raskt.",
              image:
                "https://cdn.sanity.io/images/your-sanity-project/production/afc18a9165db1151e93967a58be6a814535970a7-353x210.png?fit=clip&auto=format",
              imageAlt: "Illustrasjon av en ladeledning for elbil",
              imagePosition: "left",
            },
          ]}
        />
      </div>

      <div id="vi-tar-oss-av-administrasjon">
        <MediaAndTextLadder
          theme="tusk"
          rows={[
            {
              title: "Vi tar oss av administrasjon",
              text: "Elbillading gjennom Volterra krever minimalt administrasjonsarbeid for sameier og borettslag. Med Volterra på laget, vil styret og beboerne få en effektiv og skalérbar løsning. Administrasjon av ladeanlegget og laderne kan være tidkrevende. Heldigvis kan styret og beboerne senke skuldrene; vi tar oss av det meste.",
              image:
                "https://cdn.sanity.io/images/your-sanity-project/production/832f4f9f18c8a97757dac08ab72e0848f68afb4c-306x337.png?fit=clip&auto=format",
              imageAlt: "Illustrasjon av en ladeboks for elbillading",
              imagePosition: "right",
            },
            {
              title: "Dette er våre ansvarsområder",
              text: "Vi tar på oss ansvaret for prosjektering, installasjon, finansiering, og drift. Vi får beboerne i gang med elbillading, støtter dem når de bruker ladetjenesten og tar oss av fakturering. Vi håndterer også eventuelle spørsmål som måtte dukke opp gjennom vår 24/7 ladehjelp.",
              image:
                "https://cdn.sanity.io/images/your-sanity-project/production/4b090bbd82c077e730d83c68b2646daa39a518a9-1280x853.jpg?fit=clip&auto=format",
              imageAlt: "Familie som pakker elbilen",
              imagePosition: "left",
            },
          ]}
        />
      </div>

      <SalesRepCard
        image="https://cdn.sanity.io/images/your-sanity-project/production/f19255cef8c2e1503fd78464b8fc01b425a20d8f-1280x1280.jpg?fit=clip&auto=format"
        imageAlt="Foto av laderådgiver i Volterra"
        title="Ønsker du et tilbud?"
        description="Kontakt oss for en uforpliktende prat om hvordan vi kan hjelpe ditt borettslag eller sameie."
        buttonText="Kontakt oss"
        buttonHref="/no/kontaktskjema"
        theme="sea"
      />
    </>
  );
}
