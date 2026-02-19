import { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { RichTextSection } from "@/components/sections/RichTextSection";

export const metadata: Metadata = {
  title: "Noe gikk galt | Volterra",
  description: "Det oppstod en feil ved innsending av skjemaet.",
};

export default function KontaktskjemaFeilPage() {
  return (
    <>
      <PageHero
        title="Noe gikk galt"
        text="Skjemaet kunne ikke sendes akkurat nå. Prøv igjen, eller kontakt oss på e-post."
        theme="castro"
        compact
      />

      <RichTextSection theme="alabaster">
        <p>
          Du kan sende e-post til <a href="mailto:post@volterra.example.com">post@volterra.example.com</a>.
        </p>
        <p>
          <Link href="/no/kontaktskjema">Tilbake til kontaktskjema</Link>
        </p>
      </RichTextSection>
    </>
  );
}
