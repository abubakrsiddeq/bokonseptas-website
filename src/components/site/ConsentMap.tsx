"use client";

import { MapPin } from "@/components/icons";
import { readConsent, saveConsent, useConsent } from "@/lib/consent";

// Google Maps sets cookies, so the map loads only after the visitor allows it.
export function ConsentMap({ src, title, address }: { src: string; title: string; address: string }) {
  const consent = useConsent();
  const box = "block h-72 w-full lg:h-80";

  if (consent?.map) {
    return (
      <iframe
        title={title}
        src={src}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className={`${box} border-0 grayscale-[0.35]`}
      />
    );
  }

  return (
    <div className={`${box} grid place-items-center bg-nordic-alabaster p-6 text-center`}>
      <div className="flex max-w-xs flex-col items-center gap-3">
        <span className="grid size-12 place-items-center rounded-full bg-brand-50 text-nordic-teal">
          <MapPin size={22} />
        </span>
        <p className="text-sm font-semibold whitespace-pre-line text-nordic-deep">{address}</p>
        <p className="text-[13px] leading-relaxed text-nordic-muted">
          Kartet lastes fra Google, som får IP-adressen din og kan sette informasjonskapsler.
        </p>
        <button
          type="button"
          onClick={() => saveConsent({ ...(readConsent() ?? { chat: false }), map: true })}
          className="btn btn-light"
        >
          Vis kart
        </button>
      </div>
    </div>
  );
}
