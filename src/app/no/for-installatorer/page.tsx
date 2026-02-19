import { Metadata } from "next";
import { MediaAndTextLadder } from "@/components/sections/MediaAndTextLadder";
import { PageHero } from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "For installatører | Volterra",
  description:
    "Bli vår installatørpartner og vær med på å bygge fremtidens ladeinfrastruktur.",
};

export default function ForInstallatorerPage() {
  return (
    <>
      <PageHero
        title="For installatører"
        text="Bli vår installatørpartner og vær med på å bygge fremtidens ladeinfrastruktur. Vi søker dyktige elektrikere og installatører over hele Norge."
        theme="sea"
        image="https://cdn.sanity.io/images/your-sanity-project/production/fb98c2b09484c762f63e254b9997b37517c98442-1280x853.jpg?fit=clip&auto=format"
        imageAlt="Installatører på jobb"
        compact
      />

      <MediaAndTextLadder
        theme="alabaster"
        rows={[
          {
            title: "Bli vår installatørpartner",
            text: "Som installatørpartner får du tilgang til spennende oppdrag og et solid fagmiljø. Vi tilbyr konkurransedyktige betingelser og god oppfølging.",
            image:
              "https://cdn.sanity.io/images/your-sanity-project/production/fb98c2b09484c762f63e254b9997b37517c98442-1280x853.jpg?fit=clip&auto=format",
            imageAlt: "Installatører på jobb",
            buttonText: "Bli partner",
            buttonHref: "/no/for-installatorer/bli-var-installatorpartner",
          },
          {
            title: "HMS for installatører",
            text: "Sikkerhet er vår høyeste prioritet. Her finner du viktig informasjon om HMS-rutiner og krav.",
            image:
              "https://cdn.sanity.io/images/your-sanity-project/production/60c2d1a4d628c60295b225bab0e893dc1f86c03e-1280x853.jpg?fit=clip&auto=format",
            imageAlt: "HMS på arbeidsplassen",
            buttonText: "Les om HMS",
            buttonHref: "/no/for-installatorer/hms",
          },
        ]}
      />
    </>
  );
}
