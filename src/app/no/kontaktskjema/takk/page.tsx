import { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { RichTextSection } from "@/components/sections/RichTextSection";

export const metadata: Metadata = {
  title: "Takk | Volterra",
  description: "Takk for henvendelsen. Vi tar kontakt så snart vi kan.",
};

export default function KontaktskjemaTakkPage() {
  return (
    <>
      <PageHero title="Takk!" text="Vi har mottatt henvendelsen din." theme="sea" compact />

      <RichTextSection theme="alabaster">
        <p>
          Vi tar kontakt så snart vi kan. Hvis du ikke hører fra oss, kan du
          sende e-post til <a href="mailto:post@volterra.example.com">post@volterra.example.com</a>.
        </p>
        <p>
          <Link href="/no">Til forsiden</Link>
        </p>
      </RichTextSection>
    </>
  );
}
