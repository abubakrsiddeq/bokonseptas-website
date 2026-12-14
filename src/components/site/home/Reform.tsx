import { External } from "@/components/icons";
import { SmartLink } from "@/components/SmartLink";
import { delay } from "../ui";
import { card, h2, textLink } from "./styles";
import { VideoCard } from "./YouTube";

export function Reform() {
  return (
    <section id="reformen" className="border-y border-nordic-border bg-nordic-linen py-20">
      <div className="container-x grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        <div data-reveal className={`${card} flex flex-col justify-between gap-6 p-8 md:p-10 lg:col-span-7`}>
          <div className="flex flex-col gap-4">
            <span className="w-fit rounded-full bg-nordic-coral-soft px-3.5 py-1 text-xs font-bold tracking-wide text-nordic-coral">
              NORDISK VELFERDSTEKNOLOGI
            </span>
            <h2 className={h2}>Bo Trygt Hjemme Reformen</h2>
            <p className="text-base leading-relaxed text-nordic-muted">
              Regjeringens kvalitetsreform «Bo trygt hjemme» (Meld. St. 24) har som mål at flere eldre og personer med
              kognitiv svikt skal kunne bo trygt i eget hjem lenger, med økt livskvalitet og riktig støtte.
            </p>
            <div className="flex flex-col gap-2 border-t border-nordic-border pt-4">
              <h3 className="text-base font-bold text-nordic-deep">Sentrale Reformmål (2024–2028)</h3>
              <p className="text-sm leading-relaxed text-nordic-muted">
                Økt bruk av velferdsteknologi gir bedre forutsigbarhet i hverdagen og sikrer at fellesskapets ressurser
                utnyttes effektivt, samtidig som brukerens frihet ivaretas.
              </p>
            </div>
          </div>
          <SmartLink href="/kontakt-oss/" className={`${textLink} w-fit`}>
            Snakk med oss om reformen
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </SmartLink>
        </div>

        <div data-reveal style={delay(2)} className="flex flex-col gap-6 lg:col-span-5">
          <VideoCard
            id="76oDbnhnHPw"
            title="Bo Trygt Hjemme Reformen - Helsedirektoratet"
            source="Helsedirektoratet"
            subtitle="En reform for livskvalitet, trygghet og fellesskap"
          />

          <div className={`${card} flex flex-1 flex-col justify-between gap-5 p-8`}>
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold text-nordic-teal">Aldring og helse · Helsedirektoratet</span>
              <h3 className="font-editorial text-2xl font-semibold text-nordic-deep">
                Demenskartet – Verktøy for Fremtidsplanlegging
              </h3>
              <p className="text-sm leading-relaxed text-nordic-muted">
                Prognoser og analyser for forekomst av demens i norske kommuner mot 2030, 2040 og 2050.
              </p>
            </div>
            <a
              href="https://demenskartet.no/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-nordic-border bg-nordic-linen px-5 py-2.5 text-sm font-semibold text-nordic-deep transition-colors hover:border-nordic-teal hover:bg-nordic-teal hover:text-white"
            >
              Utforsk Demenskartet
              <External size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
