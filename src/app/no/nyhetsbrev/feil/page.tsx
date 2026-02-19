import { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { RichTextSection } from "@/components/sections/RichTextSection";

export const metadata: Metadata = {
  title: "Noe gikk galt | Volterra",
  description: "Det oppstod en feil ved påmelding til nyhetsbrev.",
};

export default function NyhetsbrevFeilPage() {
  return (
    <>
      <PageHero
        title="Noe gikk galt"
        text="Påmeldingen kunne ikke gjennomføres akkurat nå. Prøv igjen om litt."
        theme="castro"
        compact
      />

      <RichTextSection theme="alabaster">
        <p>
          <Link href="/no/nyhetsbrev">Tilbake til påmelding</Link>
        </p>
      </RichTextSection>
    </>
  );
}
