import { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { MediaAndTextLadder } from "@/components/sections/MediaAndTextLadder";
import { RichTextSection } from "@/components/sections/RichTextSection";
import { LinkBlock } from "@/components/sections/LinkBlock";
import { HeartIcon } from "@/components/ui/HeartIcon";

export const metadata: Metadata = {
  title: "For styret | Volterra",
  description:
    "Vi er spesialister på installasjon og drift av ladeanlegg for elbiler i borettslag og sameier. På denne siden finner du en oversikt over våre tjenester.",
};

export default function ForStyretPage() {
  return (
    <>
      <PageHero
        title="For styret"
        text="Vi er spesialister på installasjon og drift av ladeanlegg for elbiler i borettslag og sameier. På denne siden finner du en oversikt over våre tjenester."
        theme="sea"
        compact
      />

      <RichTextSection theme="alabaster">
        <div
          className="rounded-lg p-8 mb-8"
          style={{ backgroundColor: "oklch(95.73% 0.046 113.88)" }}
        >
          <div className="flex flex-col md:flex-row gap-6 items-center">
            <HeartIcon size={96} />
            <div className="flex-1">
              <h3 style={{ color: "oklch(20.87% 0.085 357.72)" }}>
                For deg som allerede er kunde
              </h3>
              <p
                style={{ color: "oklch(20.87% 0.085 357.72)" }}
                className="mb-4"
              >
                På denne siden finner du nyttig informasjon for deg som er
                styremedlem i ditt borettslag eller sameie
              </p>
              <LinkBlock
                href="/no/for-styret/for-deg-som-allerede-er-kunde"
                title="Gå til din side"
                theme="sea"
              />
            </div>
          </div>
        </div>
      </RichTextSection>

      <MediaAndTextLadder
        theme="alabaster"
        rows={[
          {
            title: "Elbillading til borettslag og sameier",
            text: "Vi tilbyr komplette løsninger for elbillading i borettslag og sameier. Fra planlegging til installasjon og drift - vi tar oss av alt.",
            image:
              "https://cdn.sanity.io/images/your-sanity-project/production/49fe5b668ca29cae9248d6ff2afc1446f108d65c-1280x854.jpg?fit=clip&auto=format",
            imageAlt: "Bilde av en elbil, utendørs ladeboks og boliger",
            buttonText: "Les mer",
            buttonHref: "/no/for-styret/elbillading-til-borettslag-og-sameie",
          },
          {
            title: "Administrasjon av eksisterende ladeanlegg",
            text: "Har dere allerede ladeanlegg? Vi kan ta over administrasjonen og sørge for at alt fungerer optimalt.",
            image:
              "https://cdn.sanity.io/images/your-sanity-project/production/60c2d1a4d628c60295b225bab0e893dc1f86c03e-1280x853.jpg?fit=clip&auto=format",
            imageAlt: "Bilde av en mann og en ladeboks",
            buttonText: "Les mer",
            buttonHref:
              "/no/for-styret/elbillading-til-borettslag-og-sameie/drift-av-ladeanlegg",
          },
          {
            title: "Guide: Seks enkle steg til elbillading",
            text: "Last ned vår guide som forklarer hvordan ditt borettslag eller sameie kan komme i gang med elbillading.",
            image:
              "https://cdn.sanity.io/images/your-sanity-project/production/fb98c2b09484c762f63e254b9997b37517c98442-1280x853.jpg?fit=clip&auto=format",
            imageAlt: "Bilde av 3 menn foran et leilighetskompleks",
            buttonText: "Last ned guiden",
            buttonHref: "/no/kontaktskjema",
          },
          {
            title: "Aktuelle regler for lading av elbil",
            text: "Les om regelverket som gjelder for elbillading i borettslag og sameier.",
            image:
              "https://cdn.sanity.io/images/your-sanity-project/production/e96671ae73ee169b5e98ac7cdb074c42c41a1bd5-1200x800.jpg?fit=clip&auto=format",
            imageAlt: "Bilde av en dame som lader elbilen utenfor leiligheten",
            buttonText: "Les mer",
            buttonHref:
              "/no/for-styret/elbillading-til-borettslag-og-sameie/regler",
          },
        ]}
      />
    </>
  );
}
