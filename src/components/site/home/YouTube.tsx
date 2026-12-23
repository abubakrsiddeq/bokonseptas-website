"use client";

import { useState } from "react";
import { Play } from "@/components/icons";

// A dark card with a play button; YouTube's ~1 MB player only loads
// when the visitor presses play.
export function VideoCard({ id, title, source, subtitle }: { id: string; title: string; source: string; subtitle: string }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <div className="relative aspect-video overflow-hidden rounded-editorial bg-nordic-deep">
        <iframe
          className="absolute inset-0 size-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Spill av video: ${title}`}
      className="group flex flex-col justify-between gap-6 rounded-editorial bg-nordic-deep p-8 text-left text-white transition-colors hover:bg-nordic-deep-hover"
    >
      <span className="text-xs text-white/80">{source}</span>
      <span className="flex items-center gap-4">
        <span className="grid size-14 shrink-0 place-items-center rounded-full bg-white text-nordic-teal transition-transform group-hover:scale-105">
          <Play size={24} className="ml-0.5" />
        </span>
        <span className="flex flex-col">
          <span className="font-editorial text-xl font-semibold">Bo trygt hjemme</span>
          <span className="text-xs text-white/80">{subtitle}</span>
          <span className="mt-1 text-[11px] text-white/60">Videoen lastes fra YouTube når du trykker play.</span>
        </span>
      </span>
    </button>
  );
}
