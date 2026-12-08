import { Img } from "@/components/Img";
import { Quote } from "@/components/icons";
import { delay, SectionHeader } from "../ui";

export function About() {
  return (
    <section id="Omoss" className="relative py-14 md:py-20">
      <div className="container-x">
        <SectionHeader
          eyebrow="Om oss"
          title="Hvem vi er"
          subtitle="Norsk-eid omsorgsselskap med ekspertise på kognitiv svikt og demens."
        />

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-2 lg:gap-12">
          <div data-reveal className="card p-6 md:p-9">
            <p className="text-[16.5px] leading-[1.8]">
              <span className="font-semibold text-brand-600">Bo Konsept AS</span> er et norsk-eid selskap etablert og
              drevet av helsepersonell med mer enn <span className="font-semibold text-brand-600">25 års erfaring</span>{" "}
              innen omsorgstjenester. Vi har særlig kompetanse på kognitiv svikt og demensomsorg.
            </p>

            <figure className="relative my-6 overflow-hidden rounded-3xl bg-gradient-to-br from-brand to-brand-600 p-6 text-white shadow-glow transition-transform duration-500 ease-out-soft hover:-translate-y-1 md:p-8">
              <Quote size={34} className="text-white/35" />
              <blockquote className="mt-3 text-[16.5px] leading-[1.7] font-medium">
                Vi kan bidratil at mennesker med kognitiv svikt opplever trygghet, selvstendighet og økt livskvalitet,
                samtidig som vi avlaster pårørende og styrker bærekraften i helse og omsorgstjenestene.
              </blockquote>
              <span aria-hidden="true" className="absolute -top-10 -right-10 size-36 rounded-full bg-white/10" />
              <span aria-hidden="true" className="absolute -bottom-8 -left-8 size-24 rounded-full bg-white/10" />
            </figure>

            <p className="text-[16.5px] leading-[1.8]">
              Selskapet ble etablert etter grundige analyser av eksisterende data og identifiserte utfordringer i
              etablerte tjenestetilbud. Vår inspirasjon kom fra konferansen «Bo Trygt Hjemme», arrangert av Husbanken og
              Helsedirektoratet den <b className="font-semibold text-ink">22. oktober 2024</b>.
            </p>
          </div>

          <div data-reveal style={delay(2)} className="relative mx-auto w-full max-w-[600px] lg:max-w-none">
            <div className="overflow-hidden rounded-[2rem] shadow-lift">
              <Img
                src="/img/site/hvem-vi-er.png"
                alt="Hvem-vi-er-bokonseptas.no"
                blur
                sizes="(min-width: 1024px) 560px, 92vw"
                className="h-auto w-full transition-transform duration-700 ease-out-soft hover:scale-[1.03]"
              />
            </div>
            <div className="relative z-10 mx-3 -mt-14 rounded-3xl bg-white/95 p-5 md:p-6 shadow-lift ring-1 ring-ink/5 backdrop-blur-md transition-transform duration-500 hover:-translate-y-1 md:mr-[-1.5rem] md:ml-auto md:w-[78%] lg:-mt-20">
              <h3 className="flex items-center gap-2.5 text-lg font-semibold text-ink">
                <span aria-hidden="true" className="h-6 w-1.5 rounded-full bg-gradient-to-b from-accent to-brand" />
                Samfunnsfloke
              </h3>
              <p className="mt-3 text-[14.5px] leading-relaxed">
                Kognitiv svikt og demens er en av vår tids store samfunnsfloker. En samfunnsfloke er en kompleks
                utfordring der verken problemet eller løsningen er tydelig definert. Når vi snakker om demens, handler
                det ikke bare om medisinske tilstander, men også om familier, omsorgstjenester, økonomi og
                samfunnsplanlegging.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
