import { ArrowRight, Phone, Shield } from "@/components/icons";
import { SmartLink } from "@/components/SmartLink";
import { SITE } from "@/lib/site";

// Call to action at the end of pages and blog posts.
export function CtaBox({ kind }: { kind: "contact" | "bth" }) {
  const bth = kind === "bth";
  return (
    <section className="py-16 md:py-20">
      <div className="container-x">
        <div
          data-reveal
          className="relative isolate overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand via-brand-600 to-[#2f7f7d] px-6 py-10 text-white shadow-lift md:px-12 md:py-12"
        >
          <span aria-hidden="true" className="absolute -top-16 -right-16 -z-10 size-56 rounded-full bg-white/[0.07]" />
          <span aria-hidden="true" className="absolute -bottom-12 -left-12 -z-10 size-40 rounded-full bg-white/[0.06]" />
          <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
            <div className="max-w-2xl">
              {bth && (
                <span className="mb-4 grid size-12 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/20">
                  <Shield size={24} />
                </span>
              )}
              <h2 className="text-[clamp(1.5rem,1.1rem+1.4vw,2rem)] leading-tight font-semibold text-white">
                {bth ? "Trygghet hjemme med Bo Trygt Hjemme" : "Vil du vite mer?"}
              </h2>
              <p className="mt-3 text-[16px] leading-relaxed text-white/85">
                {bth
                  ? "Appen samler nødvarsel, sanntidsposisjon, samtaler og trygg innsjekk for personer med kognitiv svikt og deres pårørende."
                  : `Ring oss på ${SITE.phone} eller send en e-post til ${SITE.email}, så hjelper vi deg.`}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {bth ? (
                <SmartLink href="/botrygthjemme/" className="btn bg-white text-brand-700 shadow-soft hover:-translate-y-0.5 hover:bg-brand-50">
                  Les om appen
                  <ArrowRight size={18} />
                </SmartLink>
              ) : (
                <SmartLink href="/kontakt-oss/" className="btn bg-white text-brand-700 shadow-soft hover:-translate-y-0.5 hover:bg-brand-50">
                  Kontakt oss
                  <ArrowRight size={18} />
                </SmartLink>
              )}
              <a href={SITE.phoneHref} className="btn bg-white/10 text-white ring-1 ring-white/30 hover:-translate-y-0.5 hover:bg-white/20">
                <Phone size={18} />
                {SITE.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
