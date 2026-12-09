import { Img } from "@/components/Img";
import { SmartLink } from "@/components/SmartLink";
import { ArrowRight, Heart } from "@/components/icons";
import { SITE } from "@/lib/site";
import { delay, Dots } from "../ui";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-cream pt-28 pb-12 md:pt-32 lg:pb-16">
      {/* background shapes */}
      <div aria-hidden="true" className="absolute -top-32 right-[-12%] -z-10 size-[640px] rounded-full bg-[radial-gradient(circle_at_center,rgb(78_180_178/0.22),transparent_65%)]" />
      <div aria-hidden="true" className="absolute bottom-[-30%] left-[-10%] -z-10 size-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgb(255_182_163/0.25),transparent_65%)]" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-b from-transparent to-white" />

      <div className="container-x grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
        <div className="relative">
          <Img
            src="/img/site/squiggle.png"
            alt=""
            sizes="170px"
            className="pointer-events-none absolute -top-14 right-4 w-[150px] opacity-80 md:right-24 lg:-top-16 lg:right-10"
          />
          <span className="rise eyebrow bg-white">
            <Heart size={15} className="text-coral" />
            {SITE.tagline}
          </span>
          <h1
            style={delay(1)}
            className="rise mt-6 text-[clamp(2.4rem,1.4rem+3.6vw,4rem)] leading-[1.06] font-semibold tracking-tight text-ink"
          >
            Velkommen til <span className="bg-gradient-to-r from-brand-600 to-brand bg-clip-text text-transparent">Bo Konsept AS</span>
            {/* Part of the h1 so the main heading names what the company does */}
            <span
              style={delay(2)}
              className="rise mt-6 block text-[clamp(1.1rem,1rem+0.4vw,1.3rem)] leading-normal font-medium tracking-normal"
            >
              Et Norskeid Selskap Spesialisert på Kognitiv Svikt og Demensomsorg
            </span>
          </h1>
          <p style={delay(3)} className="rise mt-4 max-w-xl text-[16.5px] leading-[1.8] text-ink-soft">
            Bo Konsept AS er et dedikert team av helsepersonell med over 25 års erfaring innen omsorgstjenester. Vi er
            lidenskapelig opptatt av å tilby løsninger for personer med kognitive utfordringer, spesielt de som lever
            med demens. Våre tjenester er basert på en dyp forståelse av de utfordringene og behovene både personer og
            deres pårørende står overfor.
          </p>
          <div style={delay(4)} className="rise mt-8 flex flex-wrap items-center gap-3">
            <SmartLink href="/kontakt-oss/" className="btn btn-primary">
              Kontakt oss
              <ArrowRight size={18} />
            </SmartLink>
            <SmartLink href="/#Omoss" className="btn btn-light">
              Om oss
            </SmartLink>
          </div>
        </div>

        <div style={delay(2)} className="rise relative mx-auto w-full max-w-[520px]">
          <Dots className="absolute -top-6 -left-8 text-brand/30" />
          <div aria-hidden="true" className="absolute inset-[8%] -z-10 rounded-full border-2 border-dashed border-brand/25" />
          <div className="animate-float">
            <Img
              src="/img/site/hero.png"
              alt="Smilende datter som klemmer sin eldre mor"
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1024px) 520px, 90vw"
              className="relative h-auto w-full drop-shadow-[0_30px_40px_rgb(33_70_83/0.18)]"
            />
          </div>
          <div className="absolute bottom-[10%] -left-2 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-lift ring-1 ring-ink/5 backdrop-blur md:-left-10">
            <span className="grid size-11 place-items-center rounded-xl bg-brand text-lg font-bold text-white">25+</span>
            <span className="text-[13.5px] leading-tight font-medium text-ink">
              års erfaring
              <br />
              <span className="text-ink/55">innen omsorgstjenester</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
