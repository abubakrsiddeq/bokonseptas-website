import { ArrowRight } from "@/components/icons";
import { SmartLink } from "@/components/SmartLink";
import { delay, SectionHeader } from "../ui";
import { YouTube } from "./YouTube";

export function Reform() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="container-x">
        <SectionHeader
          eyebrow="Bo Trygt Hjemme"
          title="Bo Trygt Hjemme Reformen"
          subtitle="Støtter den nasjonale strategien for trygghet og selvstendighet ved demens."
        />

        <div className="mt-16 grid items-stretch gap-10 lg:grid-cols-2 lg:gap-12">
          <div data-reveal className="card flex flex-col justify-center p-8 md:p-10">
            <span className="self-start rounded-full bg-accent/10 px-3.5 py-1.5 text-[12px] font-semibold tracking-[0.08em] text-[#c45f10]">
              NORDISK VELFERDSTEKNOLOGI
            </span>
            <p className="mt-6 text-[16.5px] leading-[1.8]">
              Regjeringens kvalitetsreform <span className="font-semibold text-brand-600">«Bo trygt hjemme»</span> (Meld.
              St. 24) har som mål at flere eldre og personer med kognitiv svikt skal kunne bo trygt i eget hjem lenger,
              med økt livskvalitet og riktig støtte.
            </p>
            <div className="relative my-7 overflow-hidden rounded-3xl bg-gradient-to-br from-brand to-brand-600 p-7 text-[15.5px] leading-[1.7] font-medium text-white shadow-glow transition-transform duration-500 hover:-translate-y-1">
              Med vår applikasjon <strong className="font-semibold">Bo Trygt Hjemme</strong> kobler vi nasjonale
              helsemål sammen med praktisk trygghet. Vi tilbyr presis sporing, geofencing og varsling for personer med
              demens – til nytte for både bruker, pårørende og helsepersonell.
              <span aria-hidden="true" className="absolute -top-12 -right-12 size-36 rounded-full bg-white/10" />
            </div>
            <p className="text-[16.5px] leading-[1.8]">
              Gjennom målrettet bruk av helse- og velferdsteknologi bidrar vi til å forhindre utrygghet og reduksjon av
              pårørende-belastning, i full tråd med de fire satsingsområdene i reformen.
            </p>
            <SmartLink
              href="/botrygthjemme/"
              className="group mt-7 inline-flex items-center gap-2 self-start font-semibold text-brand-700"
            >
              Bo Trygt Hjemme
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </SmartLink>
          </div>

          <div data-reveal style={delay(2)} className="flex flex-col gap-6">
            <YouTube id="76oDbnhnHPw" title="Bo Trygt Hjemme Reformen - Helsedirektoratet" />
            <div className="card flex-1 p-7 transition-transform duration-500 hover:-translate-y-1">
              <h3 className="text-[1.1rem] font-semibold text-ink">Sentrale Reformmål (2024–2028)</h3>
              <p className="mt-3 text-[15px] leading-relaxed">
                Økt bruk av velferdsteknologi gir bedre forutsigbarhet i hverdagen. Vår sporingsteknologi sikrer at
                felleskapets ressurser utnyttes mer effektivt, samtidig som brukerens frihet ivaretas.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
