import { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { RichTextSection } from "@/components/sections/RichTextSection";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { LinkBlock } from "@/components/sections/LinkBlock";

export const metadata: Metadata = {
  title: "For deg som allerede er kunde | Volterra",
  description:
    "Kjære kunde. Vi er glad for at du har valgt Volterra til å administrere deres ladeanlegg. På denne siden finner du nyttig informasjon for deg som styremedlem.",
};

const ladebonusFAQ = [
  {
    question: "Hvorfor lanserer Volterra ladebonus?",
    answer:
      "Volterra er en verdiskapende leverandør av ladetjenester, der verdien vi skaper kommer både ladekundene og boligselskapene til gode. Ladebonus er en del av fremtidens energitjenester som tilbys kunder med driftsløsning gjennom Volterra. Tjenesten gir lavere ladekostnader for beboere, samtidig som den bidrar til å avlaste strømnettet.",
  },
  {
    question: "Hvorfor er Ladebonus tilgjengelig?",
    answer:
      "Ladebonus er mulig fordi vi kan tilpasse strømforbruket i ladeanlegget for å støtte strømnettet når det oppstår ubalanse mellom produksjon og forbruk. Ved å bidra til å jevne ut forskjellen mellom hvor mye strøm som produseres og brukes, reduseres belastningen på nettet. Når våre kunder lader elbilen sin, kan ladeanlegget delta i denne balanseringen. Dette er en verdifull tjeneste i energimarkedet – og bidraget belønnes med Ladebonus. Alt skjer automatisk, og du som ladekunde trenger ikke å gjøre noe selv.",
  },
  {
    question:
      "Vil styret få mindre utbetalt for strømforbruket når beboerne har Ladebonus?",
    answer:
      "Nei. Ladebonus vil ikke påvirke hva vi henter på vegne av beboere for boligselskapet. Energi (Nord Pool) eller Norgespris, vil være det samme, og Markup (som dekker nettleien) vil ikke endres.",
  },
  {
    question: "Hvem får ladebonusen i boligselskapet?",
    answer:
      "Når Volterra har aktivert tjenesten i boligselskapet, så får beboere som lader og har et aktivt ladeabonnement Ladebonus. Ladebonusen trekkes direkte fra laderegningen og gir dermed lavere kostnader for lading.",
  },
  {
    question: "Hva må styret i boligselskapet gjøre for å få i gang Ladebonus?",
    answer:
      "Styret trenger kun å oppgi målepunkt-ID for ladeanlegget. Deretter aktiverer vi tjenesten.",
  },
  {
    question: "Kan alle boligselskaper få Ladebonus?",
    answer:
      "Ja, alle boligselskaper med avtale gjennom Volterra kan i utgangspunktet få Ladebonus. Tjenesten utvides gradvis til flere områder og flere typer ladestasjoner etter hvert som vi mottar målepunkt-ID fra boligselskapene.",
  },
];

const beboerFAQ = [
  {
    question:
      "Hvordan får boligselskapet betalt for strøm brukt på ladeanlegget?",
    answer:
      "Boligselskapet får en utbetaling fra Volterra én gang i måneden. Det er en totalsum av det hver elbileier i boligselskapet har betalt av strøm via appen. Dere får faktura på strømmen til ladeanlegget fra strømleverandøren deres. Pengene dere mottar fra Volterra, bruker dere til å betale denne strømregningen. Fordelen er at boligselskapet velger strømleverandør fritt, og at elbileierne kan lade når strømprisen er lav.",
  },
  {
    question: "Hvordan betaler beboere for lading?",
    answer:
      "Ladingen blir betalt med betalingskortet elbileieren legger inn i Volterra-appen. Prisen for selve ladingen er delt opp i: Strømpris fra Nord Pool, Nettleie, og eventuell strømstøtte. Vi legger til et påslag på 60 øre per kWt for å dekke elbileierens andel av deres nettleie.",
  },
  {
    question: "Når blir beboere belastet for lading?",
    answer:
      "Både ladeabonnementet, forbruket og eventuell leie av ladestasjon blir trukket fra kortet ved månedsskiftet. Strømstøtten blir trukket fra ladeprisen i appen. Beboeren får en kvittering med oversikt over alle ladeøktene og samlet strømstøtte fratrukket.",
  },
  {
    question: "Kan beboer bestille og montere ladestasjon selv?",
    answer:
      "Nei, det er dessverre ikke mulig å bestille og montere ladestasjoner på eget initiativ, blant annet fordi det er i strid med avtalen mellom boligselskapet og Volterra. Bestillingen kan gjennomføres via vår bestillingsportal.",
  },
  {
    question: "Hvorfor får beboer ikke ladet?",
    answer:
      "Det kan være mange grunner til at en ikke får ladet. Pass på at bilen er koblet til og at du forsøker å starte lading gjennom appen. Sjekk at kabelen er dyttet godt nok opp i ladestasjonen. Hvis problemet vedvarer, kan beboer kontakte vår kundeservice.",
  },
];

export default function ForKundePage() {
  return (
    <>
      <PageHero
        title="For deg som allerede er kunde"
        text="Vi er glad for at du har valgt Volterra. Her finner du nyttig informasjon for deg som styremedlem i borettslag eller sameie."
        theme="sea"
        compact
      />

      <RichTextSection theme="alabaster">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <LinkBlock
            href="https://min.volterra.example.com"
            title="Logg inn i portalen"
            description="Administrer ditt ladeanlegg"
            theme="tusk"
          />
          <LinkBlock
            href="/no/portal"
            title="Demo kundeportal"
            description="Se fremtidens kundeportal (demo)"
            theme="alabaster"
          />
          <LinkBlock
            href="/no/kundeservice"
            title="Kundeservice"
            description="Finn svar på dine spørsmål"
            theme="sea"
          />
        </div>

        <div className="space-y-16">
          <div>
            <h2 className="mb-6">Ofte stilte spørsmål om Ladebonus</h2>
            <FAQAccordion items={ladebonusFAQ} />
          </div>

          <div>
            <h2 className="mb-6">Spørsmål og svar om betaling og beboere</h2>
            <FAQAccordion items={beboerFAQ} />
          </div>
        </div>
      </RichTextSection>
    </>
  );
}
