import { Img } from "@/components/Img";
import { SmartLink } from "@/components/SmartLink";
import { Award, Heart, Users } from "@/components/icons";
import { delay } from "../ui";
import { btnLight, btnPrimary } from "./styles";

export function Hero() {
  return (
    <section className="container-x pt-28 pb-14 md:pt-32">
      <div className="mb-10 grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-5 lg:col-span-8">
          <span className="rise inline-flex w-fit items-center gap-2 rounded-full border border-nordic-border bg-nordic-amber-soft px-3.5 py-1.5 text-xs font-semibold text-nordic-amber">
            <Heart size={14} />
            Skap Trygghet · Styrk Livskvalitet
          </span>
          <h1
            style={delay(1)}
            className="rise font-editorial text-[clamp(2.5rem,1.6rem+3vw,3.75rem)] leading-tight font-semibold tracking-tight text-nordic-forest"
          >
            Verdig demensomsorg og trygghet i eget hjem.
          </h1>
        </div>

        <div style={delay(2)} className="rise flex flex-col gap-5 pb-1 lg:col-span-4">
          <p className="text-base leading-relaxed text-nordic-muted">
            Bo Konsept AS er et norskeid kompetansemiljø drevet av helsepersonell med over 25 års erfaring innen
            kognitiv svikt og demens.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <SmartLink href="/kontakt-oss/" className={btnPrimary}>
              Kontakt oss <span aria-hidden="true">→</span>
            </SmartLink>
            <SmartLink href="/#Våre-tjenester" className={btnLight}>
              Våre tjenester
            </SmartLink>
          </div>
        </div>
      </div>

      {/* Wide framed photo with a fact strip underneath */}
      <div style={delay(3)} className="rise overflow-hidden rounded-editorial border border-nordic-border bg-white shadow-sm">
        <div className="relative isolate flex justify-center overflow-hidden bg-gradient-to-b from-nordic-linen to-nordic-alabaster px-6 pt-8">
          <span aria-hidden="true" className="absolute -top-24 -left-24 -z-10 size-72 rounded-full bg-nordic-amber-soft" />
          <span aria-hidden="true" className="absolute -right-20 -bottom-32 -z-10 size-80 rounded-full bg-white/70" />
          <Img
            src="/img/site/hero.png"
            alt="Smilende datter som klemmer sin eldre mor"
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 768px) 383px, 270px"
            className="h-[300px] w-auto md:h-[440px]"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-nordic-border bg-white px-6 py-4 text-sm md:px-8">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-medium text-nordic-forest">
            <span className="inline-flex items-center gap-2">
              <Award size={18} className="text-nordic-amber" />
              25+ års erfaring
            </span>
            <span className="inline-flex items-center gap-2">
              <Users size={18} className="text-nordic-eucalyptus" />
              Norskeid helsepersonell
            </span>
          </div>
          <span className="font-fmono text-xs text-nordic-muted">Oslo · Landsdekkende</span>
        </div>
      </div>
    </section>
  );
}
