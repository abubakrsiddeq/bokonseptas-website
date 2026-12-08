"use client";

import { useState } from "react";
import { Play } from "@/components/icons";

// Shows the video thumbnail first and only loads YouTube's ~1 MB player
// when the visitor presses play.
export function YouTube({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative aspect-video overflow-hidden rounded-3xl bg-ink shadow-lift">
      {playing ? (
        <iframe
          className="absolute inset-0 size-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 size-full"
          aria-label={`Spill av video: ${title}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- remote YouTube thumbnail */}
          <img
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            decoding="async"
            className="size-full object-cover opacity-90 transition duration-700 ease-out-soft group-hover:scale-105 group-hover:opacity-100"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/10 to-transparent" />
          <span className="absolute top-1/2 left-1/2 grid size-20 -translate-1/2 place-items-center rounded-full bg-white/95 text-brand-600 shadow-lift transition duration-500 ease-out-soft group-hover:scale-110">
            <span className="absolute inset-0 animate-ping rounded-full bg-white/40 [animation-duration:2.2s]" />
            <Play size={30} className="relative ml-1" />
          </span>
          <span className="absolute right-5 bottom-4 left-5 text-left text-[14px] font-medium text-white/90">{title}</span>
        </button>
      )}
    </div>
  );
}
