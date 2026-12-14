import { Img } from "@/components/Img";
import { Quote } from "@/components/icons";
import { delay } from "../ui";
import { card, eyebrow, h2 } from "./styles";

export function About() {
  return (
    <section id="Omoss" className="border-y border-nordic-border bg-nordic-linen py-20">
      <div className="container-x grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
        <div data-reveal className="flex flex-col gap-6 lg:col-span-6">
          <span className={eyebrow}>Om oss</span>
          <h2 className={h2}>Hvem vi er</h2>
          <p className="text-base leading-relaxed text-nordic-muted">
            Bo Konsept AS er et norskeid selskap etablert og drevet av helsepersonell med mer enn 25 års erfaring innen
            omsorgstjenester. Vi har særlig kompetanse på kognitiv svikt og demensomsorg.
          </p>

          <figure className={`${card} flex flex-col gap-3 p-8`}>
            <Quote size={26} className="text-nordic-amber" />
            <blockquote className="font-editorial text-xl leading-relaxed text-nordic-forest italic">
              «Vi kan bidra til at mennesker med kognitiv svikt opplever trygghet, selvstendighet og økt livskvalitet,
              samtidig som vi avlaster pårørende og styrker bærekraften i helse- og omsorgstjenestene.»
            </blockquote>
          </figure>

          <p className="text-sm leading-relaxed text-nordic-muted">
            Selskapet ble etablert etter grundige analyser av eksisterende data og identifiserte utfordringer. Vår
            inspirasjon kom fra konferansen «Bo Trygt Hjemme», arrangert av Husbanken og Helsedirektoratet den 22.
            oktober 2024.
          </p>
        </div>

        <div data-reveal style={delay(2)} className="flex flex-col gap-6 lg:col-span-6">
          <div className={`${card} overflow-hidden`}>
            <Img
              src="/img/site/eldre-mann-demens-trygghet-hjemme.webp"
              alt="Eldre mann sitter trygt i stolen hjemme og ser ut av vinduet med en bok i hånden"
              blur
              sizes="(min-width: 1024px) 560px, 92vw"
              className="h-72 w-full object-cover object-[70%_center] sm:h-80 lg:h-[340px]"
            />
          </div>
          <div className={`${card} flex flex-col gap-2 p-8`}>
            <h3 className="font-editorial text-2xl font-semibold text-nordic-forest">Samfunnsfloke</h3>
            <p className="text-sm leading-relaxed text-nordic-muted">
              Kognitiv svikt og demens er en av vår tids store samfunnsfloker – en kompleks utfordring som berører
              familier, omsorgstjenester, økonomi og samfunnsplanlegging.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
