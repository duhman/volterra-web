import { Metadata } from "next";
import { RichTextSection } from "@/components/sections/RichTextSection";
import { MediaAndTextLadder } from "@/components/sections/MediaAndTextLadder";
import { PageHero } from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "Om Volterra | Volterra",
  description:
    "Volterra AS er et selskap som eies av SUSI Energy Transition Fund, Eviny og Hafslund. Sammen jobber vi for en fornybar og fullelektrisk fremtid.",
};

export default function OmOssPage() {
  return (
    <>
      <PageHero
        title="Om Volterra"
        text="Som en ledende aktør for lading av elbil i Norge, er vårt mål å gjøre det enkelt for alle å lade. Vi tilbyr komplette løsninger for elbillading i borettslag og sameier - fra planlegging til installasjon og drift."
        theme="castro"
        image="https://cdn.sanity.io/images/s4opm7r3/production/f19255cef8c2e1503fd78464b8fc01b425a20d8f-1280x1280.jpg?fit=clip&auto=format"
        imageAlt="Volterra team"
        compact
      />

      <RichTextSection theme="alabaster">
        <p className="text-xl md:text-2xl font-medium leading-relaxed text-center max-w-4xl mx-auto">
          Volterra AS er et selskap som eies av{" "}
          <span className="text-sea">SUSI Energy Transition Fund</span>,{" "}
          <span className="text-sea">Eviny</span> og{" "}
          <span className="text-sea">Hafslund</span>. Sammen jobber vi for en
          fornybar og fullelektrisk fremtid.
        </p>
      </RichTextSection>

      <MediaAndTextLadder
        theme="alabaster"
        rows={[
          {
            title: "Dette er Volterra",
            text: "Vi er spesialister på elbillading i borettslag og sameier. Med over 1800 ladeanlegg og 190 000 parkeringsplasser er vi en av Norges største aktører innen elbillading for boligselskaper.",
            image:
              "https://cdn.sanity.io/images/s4opm7r3/production/f19255cef8c2e1503fd78464b8fc01b425a20d8f-1280x1280.jpg?fit=clip&auto=format",
            imageAlt: "Foto av Volterra-ansatt",
            buttonText: "Les mer om oss",
            buttonHref: "/no/om-oss/dette-er-volterra",
          },
          {
            title: "Hvorfor velge Volterra",
            text: "Vi tilbyr fleksible løsninger tilpasset ditt borettslag eller sameie. Enten du ønsker å eie eller leie ladeutstyr, har vi en løsning for deg.",
            image:
              "https://cdn.sanity.io/images/s4opm7r3/production/49fe5b668ca29cae9248d6ff2afc1446f108d65c-1280x854.jpg?fit=clip&auto=format",
            imageAlt: "Bilde av elbil og ladeboks",
            buttonText: "Våre fordeler",
            buttonHref: "/no/om-oss/hvorfor-velge-volterra",
          },
        ]}
      />

      <RichTextSection theme="alabaster">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="mb-4">AI-verktøy</h3>
          <p className="text-lg text-gallery mb-6">
            Utforsk våre AI-drevne verktøy som hjelper deg med å effektivisere
            arbeidet. Generer profesjonelle presentasjoner, analyser data og få
            innsikt på sekunder.
          </p>
          <div>
            <a
              href="/no/tools"
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-dark rounded-xl hover:brightness-95 transition-colors font-medium"
            >
              Prøv verktøyene
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
          </div>
        </div>
      </RichTextSection>

      <RichTextSection theme="tusk">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="mb-8">Kontaktinformasjon</h3>
          <div className="space-y-4 text-lg">
            <p>
              <strong className="block text-sm uppercase tracking-wider text-dark/60 mb-1">
                E-post
              </strong>
              <a
                href="mailto:post@volterra.example.com"
                className="underline hover:text-sea transition-colors"
              >
                post@volterra.example.com
              </a>
            </p>
            <p>
              <strong className="block text-sm uppercase tracking-wider text-dark/60 mb-1">
                Adresse
              </strong>
              <a
                href="https://maps.app.goo.gl/XPgBrMe2f5N1xsyy6"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-sea transition-colors"
              >
                Pilestredet 12, 0180 Oslo
              </a>
            </p>
            <p>
              <strong className="block text-sm uppercase tracking-wider text-dark/60 mb-1">
                Organisasjonsnummer
              </strong>
              <span>999 060 285</span>
            </p>
          </div>
        </div>
      </RichTextSection>
    </>
  );
}
