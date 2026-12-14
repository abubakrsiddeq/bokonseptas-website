import { Award, Bulb, Target, Users } from "@/components/icons";
import { delay } from "../ui";
import { card, eyebrow, h2 } from "./styles";

const ITEMS = [
  {
    title: "Bred Erfaring",
    text: "Dyp klinisk og praktisk erfaring med demens og kognitive utfordringer.",
    icon: Award,
  },
  {
    title: "Kvalifisert Personell",
    text: "Sertifiserte norske helsearbeidere sikrer trygg og pålitelig omsorg.",
    icon: Users,
  },
  {
    title: "Innovasjon i Omsorg",
    text: "Medfølelse kombinert med velferdsteknologi for bedre livskvalitet.",
    icon: Bulb,
  },
  {
    title: "Fremtidsrettede Løsninger",
    text: "Forberedt på morgendagens omsorgsbehov i norske hjem og kommuner.",
    icon: Target,
  },
];

/** "Husk dette" quote next to "Hvorfor velge oss?" */
export function WhyUs() {
  return (
    <section className="border-t border-nordic-border bg-nordic-linen py-20">
      <div className="container-x grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        <div
          data-reveal
          className="flex flex-col gap-4 rounded-editorial border border-nordic-border bg-nordic-amber-soft p-8 md:p-10 lg:col-span-5"
        >
          <span className={eyebrow}>Husk dette</span>
          <h2 className="font-editorial text-3xl leading-tight font-semibold text-nordic-forest">
            Hvis du / dere elsker noen med Alzheimers
          </h2>
          <p className="font-editorial text-base leading-relaxed text-nordic-ink italic">
            «Be meg ikke om å huske. Prøv ikke å få meg til å forstå. La meg hvile og vite at du er med meg. Kyss meg på
            kinnet og hold min hånd. Vær så snill, stå ved min side og elsk meg til jeg ikke finnes lenger.»
          </p>
        </div>

        <div className="flex flex-col gap-6 lg:col-span-7">
          <div data-reveal className="flex flex-col gap-1">
            <h2 className={h2}>Hvorfor velge oss?</h2>
            <p className="text-base text-nordic-muted">
              Ekspertpleie og innovative løsninger for demens og kognitive svekkelser.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {ITEMS.map((item, i) => (
              <div key={item.title} data-reveal style={delay(i)} className={`${card} flex flex-col gap-2 p-6`}>
                <item.icon size={24} className="text-nordic-eucalyptus" />
                <h3 className="text-base font-bold text-nordic-forest">{item.title}</h3>
                <p className="text-sm leading-relaxed text-nordic-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
