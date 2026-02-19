import { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { RichTextSection } from "@/components/sections/RichTextSection";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { sanityImageUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Kundecase",
  description:
    "Se hvorfor borettslag og sameier over hele Norge har valgt Volterra for elbillading med fleksible løsninger, mindre administrasjon og rettferdig kostnadsfordeling.",
};

const cases = [
  {
    title: "Svarttjern borettslag: Byttet ladeleverandør uten å eie anlegget",
    description:
      "Svarttjern borettslag byttet ladeleverandør uten å eie ladeanlegget. Med Volterra fikk beboerne lavere kostnader, fleksible abonnement og valgfrihet.",
    image: sanityImageUrl(
      "image-e59dda36730f7e85c3ff6e58bb03b74c82e64bde-4032x3024-jpg"
    ),
    imageAlt: "Svarttjern borettslag",
    href: "https://volterra.example.com/no/artikler/svarttjern-borettslag-byttet-ladeleverandor-uten-a-eie-anlegget",
  },
  {
    title: "Kalbakken: Et stort ladeprosjekt med tre borettslag",
    description:
      "Tre borettslag på Kalbakken fikk elbillading i stor skala med Volterra – effektiv utbygging og fremtidsrettet løsning.",
    image: sanityImageUrl(
      "image-38f238a7267fe320a46080f364475416c1786b68-1280x853-jpg"
    ),
    imageAlt:
      "Bilde av en parkeringsplass med gravmaskin og mennesker som arbeider utenfor et leilighetskompleks",
    href: "https://volterra.example.com/no/artikler/kalbakken-blir-ladeklar",
  },
  {
    title:
      "Mortensrud: Sameie og borettslag valgte ulike modeller for elbillading med fleksibel løsning fra Volterra.",
    description:
      "Sameie og borettslag på Mortensrud valgte ulike modeller for elbillading – begge med fleksibel løsning fra Volterra.",
    image: sanityImageUrl(
      "image-3501bdd79556aa6a6e4fc7c4b0d69cf9d0cce272-1176x660-png"
    ),
    imageAlt:
      "Bilde av to menn ved siden av en zaptec ladeboks for elbil på en utendørs parkeringsplass",
    href: "https://volterra.example.com/no/artikler/naboene-pa-mortensrud",
  },
  {
    title: "Nesttunvannet Terrasse: Fra elbilansvarlig til minimal administrasjon",
    description:
      "Sameiet Nesttunvannet Terrasse fikk elbillading uten administrasjon med Volterra – med timesspot uten påslag, automatisk strømstøtte og rettferdig fordeling.",
    image: sanityImageUrl(
      "image-4d3fd4ac86798c849f53b06897cf31b102dabbb5-8037x5504-jpg"
    ),
    imageAlt: "Mann foran rød elbil som lader i borettslagets garasje",
    href: "https://volterra.example.com/no/artikler/med-volterra-kan-elbilansvarlig-paal-endelig-ta-seg-en-pust-i-bakken",
  },
];

export default function KundecasePage() {
  return (
    <>
      <PageHero title="Kundecase" theme="castro" compact />

      <RichTextSection theme="alabaster">
        <p className="text-xl md:text-2xl font-medium leading-relaxed text-center max-w-4xl mx-auto mb-4">
          Å velge løsning for elbillading er en viktig beslutning for styret i
          borettslag og sameier.
        </p>
        <p className="text-lg leading-relaxed text-center max-w-4xl mx-auto opacity-80">
          Her har vi samlet eksempler på hvordan borettslag og sameier har valgt
          Volterra for elbillading. Kundecasene viser ulike veivalg – eie eller
          leie, bytte leverandør eller bygge nytt – og hvilke erfaringer styrene
          sitter igjen med.
        </p>
      </RichTextSection>

      <section className="py-24 bg-light">
        <div className="mx-auto max-w-[1120px] px-5">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Artikler</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {cases.map((caseItem, index) => (
              <Link
                key={index}
                href={caseItem.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative h-56 w-full overflow-hidden">
                  <Image
                    src={caseItem.image}
                    alt={caseItem.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold mb-3 group-hover:text-sea transition-colors">
                    {caseItem.title}
                  </h3>
                  <p className="text-dark/70 mb-6 flex-1">
                    {caseItem.description}
                  </p>
                  <div className="flex items-center text-sea font-medium text-sm mt-auto">
                    Les mer{" "}
                    <ArrowRight
                      size={16}
                      className="ml-2 transition-transform group-hover:translate-x-1"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
