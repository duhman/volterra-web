import { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { RichTextSection } from "@/components/sections/RichTextSection";
import { ArrowRight, BookOpen, Scale, Users, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Regler for lading av elbil i borettslag og sameier | Volterra",
  description:
    "Les om regelverket som gjelder for elbillading i borettslag og sameier. Retten til lading ble lovfestet i januar 2021.",
};

export default function ReglerPage() {
  return (
    <>
      <PageHero
        title="Aktuelle regler for lading av elbil"
        text="Les om regelverket som gjelder for elbillading i borettslag og sameier. Retten til lading ble lovfestet i januar 2021."
        image="https://cdn.sanity.io/images/your-sanity-project/production/e96671ae73ee169b5e98ac7cdb074c42c41a1bd5-1200x800.jpg?fit=clip&auto=format"
        imageAlt="Bilde av en dame som lader elbilen utenfor leiligheten"
        theme="sea"
        compact
      />

      <RichTextSection theme="alabaster">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Lovfestet rett til lading</h2>
          <p className="text-lg leading-relaxed mb-6">
            Retten til lading av elbil og ladbar hybrid i sameier og borettslag
            ble lovfestet i januar 2021. Det betyr at beboerne har rett til å få
            satt opp lader med styrets samtykke.
          </p>
          <p className="text-lg leading-relaxed mb-8">
            Lovverket gjør også at beboere, som har rett til å parkere på
            eiendommen uten å disponere egen plass, kan kreve at det blir satt
            opp ladepunkt.
          </p>
        </div>
      </RichTextSection>

      <section className="py-24 bg-light">
        <div className="mx-auto max-w-[1120px] px-5">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            Viktige punkter i regelverket
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <div className="w-12 h-12 bg-sea/10 rounded-xl flex items-center justify-center text-sea mb-6">
                <Scale size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4">Rett til lading</h3>
              <p className="text-dark/70 leading-relaxed">
                Beboere i borettslag og sameier har rett til å etablere
                ladepunkt for elbil. Styret kan kun nekte dersom det foreligger
                saklig grunn, for eksempel at det ikke er teknisk mulig eller at
                kostnadene blir urimelig høye for boligselskapet.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <div className="w-12 h-12 bg-highlight/10 rounded-xl flex items-center justify-center text-highlight mb-6">
                <Users size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4">Styrets rolle</h3>
              <p className="text-dark/70 leading-relaxed">
                Styret skal behandle søknader om etablering av ladepunkt innen
                rimelig tid. Styret kan stille krav til hvordan installasjonen
                skal gjennomføres, men kan ikke nekte uten saklig grunn.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <div className="w-12 h-12 bg-castro/10 rounded-xl flex items-center justify-center text-castro mb-6">
                <BookOpen size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4">Kostnadsfordeling</h3>
              <p className="text-dark/70 leading-relaxed">
                Hovedregelen er at den enkelte beboer dekker kostnadene for egen
                ladestasjon. Fellesanlegget (infrastruktur) kan finansieres av
                boligselskapet eller fordeles på de som ønsker lading.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <div className="w-12 h-12 bg-dark/10 rounded-xl flex items-center justify-center text-dark mb-6">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4">Sikkerhetskrav</h3>
              <p className="text-dark/70 leading-relaxed">
                All installasjon må utføres av autorisert elektriker og
                tilfredsstille gjeldende forskrifter. Ladestasjoner må være
                CE-merket og oppfylle relevante standarder.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-tusk">
        <div className="mx-auto max-w-[1120px] px-5 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Hvordan Volterra kan hjelpe
          </h2>
          <p className="text-xl opacity-80 max-w-3xl mx-auto mb-12">
            Vi har lang erfaring med å hjelpe borettslag og sameier med å
            etablere ladeanlegg i tråd med gjeldende regelverk. Med Volterra får
            dere en partner som kjenner regelverket og sørger for at alt gjøres
            riktig fra start.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/no/kontaktskjema"
              className="inline-flex items-center gap-2 px-8 py-4 bg-sea text-white rounded-xl font-bold hover:bg-sea/90 transition-all shadow-lg hover:-translate-y-1"
            >
              Kontakt oss
              <ArrowRight size={20} />
            </Link>
            <Link
              href="/no/for-styret/elbillading-til-borettslag-og-sameie"
              className="inline-flex items-center gap-2 px-8 py-4 bg-transparent border-2 border-sea text-sea rounded-xl font-bold hover:bg-sea hover:text-white transition-all hover:-translate-y-1"
            >
              Våre tjenester
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
