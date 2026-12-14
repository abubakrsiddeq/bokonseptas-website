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
          className="relative isolate overflow-hidden rounded-editorial bg-nordic-deep px-7 py-10 text-white md:px-12 md:py-12"
        >
          <span aria-hidden="true" className="absolute -top-24 -right-20 -z-10 size-72 rounded-full bg-brand/15" />
          <span aria-hidden="true" className="absolute -bottom-28 -left-20 -z-10 size-56 rounded-full bg-coral/10" />
          <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
            <div className="max-w-2xl">
              {bth && (
                <span className="mb-4 grid size-12 place-items-center rounded-xl bg-white/10 text-brand-300">
                  <Shield size={24} />
                </span>
              )}
              <h2 className="font-editorial text-[clamp(1.7rem,1.3rem+1.4vw,2.3rem)] leading-tight font-semibold text-white">
                {bth ? "Trygghet hjemme med Bo Trygt Hjemme" : "Vil du vite mer?"}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-white/80">
                {bth
                  ? "Appen samler nødvarsel, sanntidsposisjon, samtaler og trygg innsjekk for personer med kognitiv svikt og deres pårørende."
                  : `Ring oss på ${SITE.phone} eller send en e-post til ${SITE.email}, så hjelper vi deg.`}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <SmartLink
                href={bth ? "/botrygthjemme/" : "/kontakt-oss/"}
                className="btn bg-white text-nordic-deep hover:bg-brand-50"
              >
                {bth ? "Les om appen" : "Kontakt oss"}
                <ArrowRight size={16} />
              </SmartLink>
              <a href={SITE.phoneHref} className="btn border border-white/25 text-white hover:bg-white/10">
                <Phone size={16} />
                {SITE.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
