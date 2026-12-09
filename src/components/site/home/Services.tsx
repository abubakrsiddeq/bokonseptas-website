import { ArrowRight, HomeIcon, Laptop, Shield } from "@/components/icons";
import { SmartLink } from "@/components/SmartLink";
import { delay, SectionHeader } from "../ui";
import { FeatureList, ServiceCard } from "./ServiceCard";

export function Services() {
  return (
    <section
      id="Våre-tjenester"
      className="relative overflow-hidden bg-gradient-to-b from-white via-brand-50/70 to-white py-14 md:py-20"
    >
      <div aria-hidden="true" className="absolute top-1/3 -left-40 size-[420px] rounded-full bg-brand/10 blur-3xl" />
      <div className="container-x relative">
        <SectionHeader
          eyebrow="Tjenester"
          title="Våre tjenester"
          subtitle="Spesialiserte tjenester for personer med kognitiv svikt."
        />

        <div className="mt-10 grid items-start gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          <div data-reveal>
            <ServiceCard icon={<Shield size={26} />} title="Bo Trygt Hjemme Applikasjon">
              <FeatureList
                items={[
                  "Spesialutviklet for personer med kognitiv svikt.",
                  "Fremtidsrettet velferdsteknologi som gjør det mulig for flere å bo trygt og lengre i eget hjem.",
                  "Ivaretar både brukernes selvstendighet og pårørendes trygghet gjennom digitale løsninger.",
                ]}
              />
              <PageLink href="/botrygthjemme/">Les mer om Bo Trygt Hjemme</PageLink>
            </ServiceCard>
          </div>

          <div data-reveal style={delay(1)}>
            <ServiceCard icon={<HomeIcon size={26} />} title="Boligtilpasning">
              <FeatureList
                items={[
                  "Tilbud til personer med kognitive utfordringer uten fast bopel i Oslo.",
                  "Tilrettelegging av bolig, enten ved flytting fra større bolig eller helt ny etablering.",
                  "Skaper trygghet, stabilitet og verdighet for en sårbar målgruppe.",
                ]}
              />
              <PageLink href="/boligtilpasning/">Les mer om boligtilpasning</PageLink>
            </ServiceCard>
          </div>

          <div data-reveal style={delay(2)} className="md:col-span-2 lg:col-span-1">
            <ServiceCard icon={<Laptop size={26} />} title="Kompetanseportalen">
              <div className="space-y-3">
                <p className="font-semibold text-ink">Kompetansejulekalender for hjemmetjenesten</p>
                <p>
                  Gi faglig påfyll som en gave, en dag av gangen. Vår digitale kompetansejulekalender er utviklet
                  spesielt for ansatte i hjemmetjenesten og kombinerer korte og engasjerende læringsdrypp med praktiske
                  verktøy som kan tas i bruk med en gang.
                </p>
                <p className="font-semibold text-ink">Temaene i årets kalender:</p>
                <FeatureList
                  items={[
                    "Brannsikkerhet: Små påminnelser og sjekklister som gjør hjemmene tryggere",
                    "Ernæringsproblematikk: Tips om tidlig oppdagelse og enkle løsninger for bedre måltidstilrettelegging",
                    "Samarbeid med pårørende: Mikroøvelser i god kommunikasjon og forventningsavklaring",
                    "Observasjonskompetanse: Daglige refleksjonskort som skjerper blikket for endringer hos brukerne",
                    "Relasjonsbygging ved kognitiv svikt: Praktiske råd for å skape trygghet og tillit i møte med personer i tidlig fase av demenssykdom",
                  ]}
                />
                <p className="font-semibold text-ink">Slik fungerer det:</p>
                <p>
                  Hver dag i desember åpnes en ny luke med korte refleksjonsoppgaver eller små quizer. Dette gir faglig
                  påfyll uten å ta for mye tid fra arbeidshverdagen og motiverer til samtale og erfaringsdeling i
                  teamet.
                </p>
                <p className="font-semibold text-ink">Mål:</p>
                <p>
                  Å skape læringsglede i førjulstiden, styrke fagkompetansen og bidra til en mer trygg og personsentrert
                  tjeneste.
                </p>
                <PageLink href="/kompetanseportalen/">Les mer om Kompetanseportalen</PageLink>
              </div>
            </ServiceCard>
          </div>
        </div>
      </div>
    </section>
  );
}

function PageLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <SmartLink href={href} className="group mt-3 inline-flex items-center gap-2 font-semibold text-brand-700">
      {children}
      <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
    </SmartLink>
  );
}
