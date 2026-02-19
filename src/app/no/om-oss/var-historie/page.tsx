import { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { RichTextSection } from "@/components/sections/RichTextSection";
import { SalesRepCard } from "@/components/sections/SalesRepCard";
import Image from "next/image";
import Link from "next/link";
import { sanityImageUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Fra Hafslund og Eviny til Volterra: Vår historie og Europas elbillading",
  description:
    "Les historien om hvordan Volterra vokste frem fra Hafslund og Eviny – og hvordan Norge la grunnlaget for elbillading i borettslag og sameier i Europa.",
};

export default function VarHistoriePage() {
  return (
    <>
      <PageHero
        title="Fra Hafslund og Eviny til Volterra: Hvordan Norge bygde fremtidens elbillading i borettslag"
        theme="alabaster"
        image={sanityImageUrl("image-994fd1d1251027c1e3bf41912d517c708eeead38-640x426-jpg")}
        imageAlt="Foto av ett fyrtårn med blått hav og himmel i bakgrunnen"
        compact
      />

      <RichTextSection theme="alabaster">
        <div className="max-w-3xl mx-auto">
          <p className="text-xl md:text-2xl font-bold leading-relaxed mb-6">
            Norge ligger lengst fremme i verden på elbil, og Volterra er en av de
            største aktørene i Norden. Men slik har det ikke alltid vært.
          </p>
          <p className="text-lg leading-relaxed opacity-80">
            Dette er historien om vårt opphav fra to av Norges største
            kraftkonsern – og hvordan vi gikk fra en idé i Oslo og Bergen til et
            internasjonalt selskap med ambisjoner for hele Europa.
          </p>
        </div>
      </RichTextSection>

      <RichTextSection theme="alabaster">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            2001–2018: Elbilene rulles ut – og et ladeproblem oppstår
          </h2>
          <p className="mb-6">
            Året er 2001. Norge står foran et valg: Skal elbiler få fritak for
            moms? Politikerne sier ja til startskuddet, som over de neste årene
            gjør Norge til verdens mest elektriske bilnasjon.
          </p>
          <p className="mb-6">
            Gjennom 2010-tallet stiger elbilsalget jevnt, og rundt 2017–2018
            eksploderer det. På ett år vokser elbilandelen av nye solgte biler
            med 41 %, og i 2018 er én av tre nybiler helelektriske.
          </p>
          <p className="mb-6">
            Gatelandskapet i de største byene forandrer seg. Stille motorer, nye
            registreringsskilt og offentlig parkeringsplasser med lader. Fordi
            det er så enkelt å lade hjemme velger folk i eneboliger å kjøpe
            elbil.
          </p>
          <p className="mb-6">
            <strong>I borettslagene? Der er det ikke like enkelt.</strong>
            <br />
            Uten kunnskap om ladeinfrastruktur oppstår hjemmelagde
            McGyver-løsninger i borettslagenes garasjer. Det fører til mangel på
            brannsikkerhet, ansvar, og oversikt over hvem som betaler for hva.
          </p>
          <figure className="my-12">
            <Image
              src={sanityImageUrl("image-8385376a96076b421594aad73b4abed5c09eb61f-640x427-jpg")}
              alt="Foto av borettslag i en by tatt fra luften"
              width={640}
              height={427}
              className="rounded-2xl shadow-xl w-full"
            />
          </figure>
        </div>
      </RichTextSection>

      <RichTextSection theme="alabaster">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            2019: Hafslund satser på fremtiden med Ladeklar
          </h2>
          <p className="mb-6">
            I 2019 oppretter{" "}
            <a
              href="https://www.hafslund.no"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sea underline hover:no-underline"
            >
              Hafslund
            </a>{" "}
            forretningsområdet Hafslund Ny Energi for å finne nye måter å
            aksellerere elektrifisering av samfunnet. Hafslund produserer store
            mengder vannkraft, men nå vil de hjelpe fornybar energi ut i
            samfunnet hvor den kan utgjøre en større forskjell. Stian Bjørhei
            blir ansatt som den aller første i den nye enheten.
          </p>
          <p className="mb-6">
            Et lite team utforsker alt fra småskala vind og sol til
            battericontainere og utslippsfrie byggeplasser. Men én idé skiller
            seg raskt ut: elbillading i borettslag.
          </p>
          <p className="mb-6">
            <strong>Her finner de to tydelige problemer å løse:</strong>
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>
              Borettslagene mangler både kompetanse og kapasitet til å få på
              plass og drifte infrastruktur for lading av elbiler, og
            </li>
            <li>
              Borettslagene mangler penger til å finansiere nødvendige
              investeringer.
            </li>
          </ul>
          <p className="mb-6">
            Da ser Hafslund muligheten: Hva om vi tar investeringen, bygger
            anlegget, drifter det – og borettslaget bare bruker det?
          </p>
          <p className="mb-6">
            <strong>Enkelt. Oversiktlig. Skalerbart.</strong>
          </p>
          <p className="mb-6">
            Ideen er så god at Hafslund velger å etablere et eget selskap for
            satsingen. Slik blir Ladeklar født, et lite gründerselskap med et
            120 år gammelt energikonsern i ryggen.
          </p>
          <figure className="my-12">
            <Image
              src={sanityImageUrl("image-a12ad626ca8ce2f07ce86bbdf051100d06078a71-5826x3888-jpg")}
              alt="Foto av mann i regnvær med en paraply ved siden av en Zaptec ladestolpe"
              width={800}
              height={533}
              className="rounded-2xl shadow-xl w-full"
            />
          </figure>

          <h3 className="text-2xl font-bold mb-6 mt-12">
            Eviny ser det samme behovet i Bergen
          </h3>
          <p className="mb-6">
            <a
              href="https://www.eviny.no/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sea underline hover:no-underline"
            >
              Eviny
            </a>{" "}
            (tidligere BKK Energi), et av Norges største energi- og
            teknologiselskaper, ser det samme behovet som Hafslund. Det blir
            stadig flere elbiler, men det finnes ingen god løsning for lading i
            boligselskap. De starter derfor sin egen satsing, Ladeplass.
          </p>
          <p className="mb-6">
            To selskaper fra to kraftkonsern og ulike byer med en og samme
            målsetning: å gjøre det enkelt og trygt å lade elbil for folk i
            borettslag og sameier.
          </p>
        </div>
      </RichTextSection>

      <RichTextSection theme="alabaster">
        <div className="max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold mb-6">
            2023: En internasjonal partner kommer inn
          </h3>
          <p className="mb-6">
            I 2023 går{" "}
            <a
              href="https://www.susi-partners.com/en/"
              className="text-sea underline hover:no-underline"
            >
              SUSI Energy Transition Fund
            </a>{" "}
            inn som majoritetseier. Det betyr:
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>internasjonal tillit</li>
            <li>langsiktig kapital</li>
            <li>styrket posisjon for europeisk vekst</li>
          </ul>
          <p className="mb-6">
            Investeringsfondet representerer store institusjoner som
            pensjonsfond og forsikringsselskaper, aktører som kun går inn i
            selskaper med solide fremtidsutsikter.
          </p>
          <figure className="my-12">
            <Image
              src={sanityImageUrl("image-dd57f34cfafff7f39440a046082c01fd8e6f1121-1200x799-jpg")}
              alt="En bro med en bilvei over havet"
              width={1200}
              height={799}
              className="rounded-2xl shadow-xl w-full"
            />
          </figure>

          <h2 className="text-3xl md:text-4xl font-bold mb-8 mt-12">
            Volterra i dag: Fra norsk erfaring til europeisk vekst
          </h2>
          <p className="mb-6">
            Volterra har i dag kontorer i Oslo,{" "}
            <Link href="/se" className="text-sea underline hover:no-underline">
              Stockholm
            </Link>
            ,{" "}
            <Link href="/dk" className="text-sea underline hover:no-underline">
              København
            </Link>{" "}
            og{" "}
            <Link href="/de" className="text-sea underline hover:no-underline">
              München
            </Link>
            . Vi er blant de største leverandørene av ladeanlegg for boligselskap
            i Norden:
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>
              <strong>190 000 ladeklare parkeringsplasser</strong>
            </li>
            <li>
              <strong>1 800 boligselskap</strong>
            </li>
            <li>
              <strong>over 30 000 daglige brukere</strong>
            </li>
          </ul>

          <div className="md:float-right md:ml-8 md:mb-8 md:w-64">
            <figure>
              <Image
                src={sanityImageUrl("image-481c4eef1da9df351c3c8201135ed7b467b75089-640x853-jpg")}
                alt="Foto av Stian Bjørhei CEO i Volterra"
                width={320}
                height={427}
                className="rounded-2xl shadow-xl w-full"
              />
              <figcaption className="text-sm text-center mt-2 opacity-70">
                Stian Bjørhei CEO i Volterra
              </figcaption>
            </figure>
          </div>

          <p className="mb-6">
            Stian Bjørhei er i dag CEO for et mye større selskap, men målet er
            det samme som fra start. Nemlig å gjøre elbillading enkelt for folk
            i borettslag og sameier rundt om i Europas største byer.
          </p>

          <h3 className="text-2xl font-bold mb-6 mt-12">
            Når Europa blir elektrisk, er vi klare
          </h3>
          <p className="mb-6">
            Europa beveger seg i riktig retning, selv om tempoet varierer fra
            land til land.
          </p>
          <p className="mb-6">
            Danmark er langt fremme, Sverige vokser jevnt, mens Tyskland
            fremdeles jobber med tempoet. Men Stian Bjørhei er ikke i tvil om
            den langsiktige retningen.
          </p>
          <p className="mb-6 italic">
            &quot;Det kommer ikke så fort som vi trodde, men det kommer. Europa blir
            elektrisk&quot;,{" "}
            <span className="not-italic">konkluderer Stian.</span>
          </p>
          <p className="mb-6">
            Når Europa går fra fossilt til elektrisk, blir hjemmelading en
            viktig del av hverdagen. Det er der vi kommer inn.
          </p>
          <p className="mb-6">
            <strong>
              Vi har gjort jobben i Norge. Vi har bygget i Norden. Nå tar vi
              kunnskapen videre ut i Europa.
            </strong>
          </p>
          <p className="mb-6">
            Volterra ble startet for å gjøre elbillading enkelt der folk bor og
            oppdraget vårt er ikke over før hele Europa kan lade hjemme like
            enkelt som vi gjør her.
          </p>
        </div>
      </RichTextSection>

      <SalesRepCard
        title="Ønsker du å se hvordan vi hjelper borettslag og sameier i praksis?"
        description="Utforsk våre kundecaser for konkrete eksempler på elbillading i borettslag og sameier."
        buttonText="Se kundecase"
        buttonHref="/no/om-oss/kundecase"
        theme="castro"
      />
    </>
  );
}
