import { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { RichTextSection } from "@/components/sections/RichTextSection";

export const metadata: Metadata = {
  title: "Takk | Volterra",
  description: "Takk for at du meldte deg på nyhetsbrevet.",
};

export default function NyhetsbrevTakkPage() {
  return (
    <>
      <PageHero
        title="Takk!"
        text="Du er nå meldt på nyhetsbrevet vårt."
        theme="sea"
        compact
      />

      <RichTextSection theme="alabaster">
        <p>
          Vi sender nyhetsbrev omtrent en gang i måneden. Du kan når som helst
          melde deg av.
        </p>
        <p>
          <Link href="/no">Til forsiden</Link>
        </p>
      </RichTextSection>
    </>
  );
}
