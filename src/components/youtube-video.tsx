"use client";

import { useState } from "react";

/**
 * A YouTube video that costs nothing until it is played: a thumbnail and a
 * play button, swapped for YouTube's player (privacy-enhanced domain) on tap.
 * Loading the real player up front would add ~1 MB of scripts to the page.
 */
export function YouTubeVideo({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-[24px] bg-midnight shadow-[0_24px_60px_-28px_rgba(19,35,58,0.55)]">
      {playing ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 h-full w-full cursor-pointer"
          aria-label={`Play video: ${title}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- YouTube's own thumbnail, not worth routing through the optimiser */}
          <img
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            decoding="async"
            onError={(e) => {
              e.currentTarget.style.visibility = "hidden";
            }}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-midnight/55 via-transparent to-transparent" />
          <span className="absolute left-1/2 top-1/2 flex h-[72px] w-[72px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 shadow-lg transition-transform duration-300 group-hover:scale-105">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="ml-1 h-7 w-7 fill-midnight">
              <path d="M8 5.5v13l10.5-6.5z" />
            </svg>
          </span>
          <span className="absolute bottom-4 left-5 right-5 text-left text-[15px] font-semibold text-white">
            {title}
          </span>
        </button>
      )}
    </div>
  );
}
