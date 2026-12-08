import { Compass, External, Quote } from "@/components/icons";
import { delay } from "../ui";

const POEM = [
  "Be meg ikke om å huske. Prøv ikke å få meg til å forstå. La meg hvile og vite at du er med meg. Kyss meg på kinnet og hold min hånd.",
  "Jeg er forvirret rundt din forståelse. Jeg er trist, syk og fortapt. Alt jeg vet at jeg trenger deg og vil at du skal være med meg så mye du orker.",
  "Mist ikke tålmodigheten når du er med meg, kjeft ikke på meg og plag meg ikke.",
  "Jeg kan ikke noe for hvordan jeg oppfører meg, jeg kan ikke endre meg, selv om jeg prøver.",
  "Husk at jeg trenger deg.",
  "At det beste ved meg har forsvunnet.",
  "Vær så snill, stå ved min side og elsk meg til jeg ikke finnes lenger.",
];

export function Remember() {
  return (
    <section className="py-14 md:py-20">
      <div className="container-x grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
        <article
          data-reveal
          className="relative isolate overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand via-brand-600 to-[#2f7f7d] px-6 py-8 text-center text-white shadow-lift transition duration-500 ease-out-soft hover:-translate-y-1 md:p-10"
        >
          <Quote size={44} className="mx-auto text-white/30" />
          <p className="mt-4 text-[15px] font-medium tracking-wide text-[#c9f7f5]">Husk dette,</p>
          <h2 className="mx-auto mt-2 max-w-lg text-[clamp(1.5rem,1.1rem+1.4vw,2rem)] leading-tight font-semibold text-white">
            Hvis du / dere elsker noen med Alzheimers
          </h2>
          <div className="mx-auto mt-6 max-w-xl space-y-2 text-[15px] leading-[1.85] text-[#e8f8f7]">
            {POEM.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <Circles />
        </article>

        <article
          data-reveal
          style={delay(2)}
          className="relative isolate flex flex-col justify-center overflow-hidden rounded-[2rem] bg-ink px-6 py-8 text-center text-white shadow-lift transition duration-500 ease-out-soft hover:-translate-y-1 md:p-10"
        >
          <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-white/10 text-brand-300 ring-1 ring-white/15">
            <Compass size={30} />
          </span>
          <h2 className="mt-6 text-[clamp(1.5rem,1.1rem+1.4vw,2rem)] leading-tight font-semibold text-white">
            Demenskartet&nbsp;- Verktøy for Fremtidsplanlegging
          </h2>
          <p className="mx-auto mt-5 max-w-md text-[15.5px] leading-[1.8] text-white/80">
            Verktøyet Demenskartet, utviklet av Nasjonalt senter for aldring og helse (Aldring og helse) på oppdrag fra
            Helsedirektoratet, gir kommuner og helse- og omsorgstjenester mulighet til å hente fram prognoser og
            analyser for forekomst av demens frem mot 2030, 2040 og 2050.
          </p>
          <a
            href="https://demenskartet.no/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn mx-auto mt-7 bg-white text-brand-700 shadow-soft hover:-translate-y-0.5 hover:bg-brand-50"
          >
            <External size={18} />
            Utforsk Demenskartet
          </a>
          <Circles />
        </article>
      </div>
    </section>
  );
}

function Circles() {
  return (
    <>
      <span aria-hidden="true" className="absolute -top-12 -right-12 -z-10 size-40 rounded-full bg-white/[0.06]" />
      <span aria-hidden="true" className="absolute -bottom-10 -left-10 -z-10 size-32 rounded-full bg-white/[0.06]" />
    </>
  );
}
