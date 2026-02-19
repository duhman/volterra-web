import { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { RichTextSection } from "@/components/sections/RichTextSection";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, User, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Artikler | Volterra",
  description:
    "Her finner du nyheter, tips og råd om elbillading for borettslag og sameier.",
};

const articles = [
  {
    title: "Eie eller leie elbillader?",
    excerpt:
      "Hva lønner seg egentlig for borettslaget? Vi ser på fordelene og ulempene ved begge modeller.",
    image:
      "https://cdn.sanity.io/images/s4opm7r3/production/6ae17b9b1f153f3eba01af9cfe740fc8dd42a7cb-176x110.png?auto=format",
    date: "Kommer snart",
    author: "Volterra",
    comingSoon: true,
  },
  {
    title: "Slik fungerer lastbalansering",
    excerpt:
      "Lastbalansering er nøkkelen til effektiv lading i større anlegg. Lær hvordan det fungerer i praksis.",
    image:
      "https://cdn.sanity.io/images/s4opm7r3/production/0eff39577fa573a5f1a5cf3cfe5d72165034153d-161x96.png?auto=format",
    date: "Kommer snart",
    author: "Teknisk avdeling",
    comingSoon: true,
  },
  {
    title: "Nye regler for elbillading i 2024",
    excerpt:
      "Hold deg oppdatert på de nyeste forskriftene og lovkravene som gjelder for ladeanlegg.",
    image:
      "https://cdn.sanity.io/images/s4opm7r3/production/39f607595f7cf2b9a3c2cc325488e20dad3aafb7-112x126.png?auto=format",
    date: "Kommer snart",
    author: "Juridisk",
    comingSoon: true,
  },
];

export default function ArtiklerPage() {
  return (
    <>
      <PageHero
        title="Artikler og nyheter"
        text="Her finner du nyheter, tips og råd om elbillading for borettslag og sameier. Hold deg oppdatert på det siste innen teknologi og regelverk."
        theme="sea"
        compact
      />

      <section className="py-24 bg-light">
        <div className="mx-auto max-w-[1120px] px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article, index) => (
              <div
                key={index}
                className="flex flex-col bg-white rounded-2xl overflow-hidden shadow-lg opacity-75"
              >
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover grayscale"
                  />
                  <div className="absolute top-4 right-4 bg-sea/90 text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5">
                    <Clock size={12} />
                    Kommer snart
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-4 text-xs text-dark/60 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} /> {article.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <User size={12} /> {article.author}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-3">{article.title}</h3>
                  <p className="text-dark/70 mb-6 flex-1">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center text-dark/40 font-medium text-sm mt-auto">
                    Artikkelen publiseres snart
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <RichTextSection theme="tusk">
        <div className="text-center">
          <h2 className="mb-6">Har du tips til oss?</h2>
          <p className="mb-8 max-w-2xl mx-auto">
            Er det noe du savner informasjon om, eller har du en god historie
            fra ditt borettslag? Vi vil gjerne høre fra deg!
          </p>
          <Link
            href="/no/kontaktskjema"
            className="inline-flex items-center gap-2 px-6 py-3 bg-sea text-white rounded-xl font-bold hover:bg-sea/90 transition-colors"
          >
            Kontakt redaksjonen
            <ArrowRight size={20} />
          </Link>
        </div>
      </RichTextSection>
    </>
  );
}
