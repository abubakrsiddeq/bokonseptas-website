import { Book, HomeIcon, Shield } from "@/components/icons";
import { SmartLink } from "@/components/SmartLink";
import { delay } from "../ui";
import { card, eyebrow, h2, textLink } from "./styles";

const SERVICES = [
  {
    title: "Bo Trygt Hjemme Applikasjon",
    text: "Presis sporing, geofencing og varsling som skaper trygghet for både bruker, pårørende og helsepersonell.",
    href: "/botrygthjemme/",
    icon: Shield,
  },
  {
    title: "Boligtilpasning",
    text: "Praktisk og kognitiv tilrettelegging av hjemmet for administrativt tildelt bruker og økt selvstendighet.",
    href: "/boligtilpasning/",
    icon: HomeIcon,
  },
  {
    title: "Kompetanseportalen",
    text: "Et fleksibelt læringsverktøy som gir helsepersonell og pårørende praksisnær kunnskap om demensomsorg.",
    href: "/kompetanseportalen/",
    icon: Book,
  },
];

export function Services() {
  return (
    <section id="Våre-tjenester" className="container-x py-20">
      <div data-reveal className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="flex flex-col gap-2">
          <span className={eyebrow}>Tjenester</span>
          <h2 className={h2}>Våre tjenester</h2>
        </div>
        <p className="max-w-md text-base text-nordic-muted">
          Spesialiserte løsninger for personer med kognitiv svikt, pårørende og kommuner.
        </p>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-3">
        {SERVICES.map((s, i) => (
          <article
            key={s.title}
            data-reveal
            style={delay(i)}
            className={`${card} group relative flex flex-col justify-between gap-8 p-8 transition duration-500 ease-out-soft hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgb(22_58_54/0.35)]`}
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="font-fmono text-xs text-nordic-muted">{String(i + 1).padStart(2, "0")}</span>
                <s.icon size={24} className="text-nordic-eucalyptus" />
              </div>
              <h3 className="font-editorial text-2xl font-semibold text-nordic-forest">{s.title}</h3>
              <p className="text-sm leading-relaxed text-nordic-muted">{s.text}</p>
            </div>
            <SmartLink
              href={s.href}
              className={`${textLink} border-t border-nordic-border pt-4 after:absolute after:inset-0 after:rounded-editorial`}
            >
              Les mer <span className="sr-only">om {s.title}</span>
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </SmartLink>
          </article>
        ))}
      </div>
    </section>
  );
}
