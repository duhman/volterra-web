import { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { RichTextSection } from "@/components/sections/RichTextSection";
import { SalesRepCard } from "@/components/sections/SalesRepCard";

export const metadata: Metadata = {
  title: "Nyhetsbrev | Volterra",
  description:
    "Meld deg på vårt nyhetsbrev for å få de siste oppdateringene om elbillading, teknologi og tips for borettslag og sameier.",
};

export default function NyhetsbrevPage() {
  return (
    <>
      <PageHero
        title="Nyhetsbrev"
        text="Meld deg på vårt nyhetsbrev for å få de siste oppdateringene om elbillading, teknologi og tips for borettslag og sameier."
        theme="sea"
        compact
      />

      <RichTextSection theme="alabaster">
        <div className="max-w-xl mx-auto">
          <h2 className="text-center mb-8">Hold deg oppdatert</h2>
          <p className="text-center mb-12 opacity-80">
            Vi sender ut nyhetsbrev ca. en gang i måneden med nyttig informasjon
            for styremedlemmer, beboere og andre som er interessert i
            elbillading. Du kan når som helst melde deg av.
          </p>

          <form
            action="/api/newsletter"
            method="post"
            className="space-y-6 bg-white p-8 rounded-2xl shadow-xl border border-gray-100"
          >
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium mb-2 text-dark"
              >
                E-postadresse *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                placeholder="din@epost.no"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-sea focus:border-transparent outline-none transition-all"
              />
            </div>

            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium mb-2 text-dark"
              >
                Navn (valgfritt)
              </label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Ditt navn"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-sea focus:border-transparent outline-none transition-all"
              />
            </div>

            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="consent"
                name="consent"
                required
                className="mt-1 w-4 h-4 text-sea border-gray-300 rounded focus:ring-sea"
              />
              <label htmlFor="consent" className="text-sm text-dark/80">
                Jeg samtykker til å motta nyhetsbrev fra Volterra. Jeg kan når
                som helst trekke tilbake samtykket.
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-sea text-white font-bold py-4 px-8 rounded-xl hover:bg-sea/90 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
            >
              Meld meg på
            </button>
          </form>
        </div>
      </RichTextSection>

      <SalesRepCard
        image="https://cdn.sanity.io/images/your-sanity-project/production/f19255cef8c2e1503fd78464b8fc01b425a20d8f-1280x1280.jpg?fit=clip&auto=format"
        imageAlt="Foto av Volterra-representant"
        title="Har du spørsmål?"
        description="Lurer du på noe om våre tjenester eller produkter? Ta gjerne kontakt med oss for en uforpliktende prat."
        buttonText="Kontakt oss"
        buttonHref="/no/kontaktskjema"
        theme="tusk"
      />
    </>
  );
}
