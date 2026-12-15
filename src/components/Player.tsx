"use client";
import { useState } from "react";

/** Native player for our files; a thumbnail that becomes the YouTube embed on click (no YouTube scripts until then). */
export function YouTube({ id, short, title, label }: { id: string; short: boolean; title: string; label: string }) {
  const [on, setOn] = useState(false);
  const ratio = short ? "aspect-[9/16] max-h-[80vh] mx-auto" : "aspect-video w-full";
  if (on)
    return (
      <iframe className={`${ratio} h-full rounded-xl`} src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
        title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
    );
  return (
    <button type="button" onClick={() => setOn(true)} aria-label={`${label}: ${title}`}
      className={`group relative block overflow-hidden rounded-xl bg-panel ${ratio}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" className="h-full w-full object-cover opacity-90" />
      <span className="absolute inset-0 m-auto flex h-16 w-16 items-center justify-center rounded-full bg-lime text-ink transition group-hover:scale-110">
        <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7" fill="currentColor" aria-hidden><path d="M7 4.5v15l13-7.5z" /></svg>
      </span>
    </button>
  );
}

export function FileVideo({ src, poster, w, h, title }: { src: string; poster: string; w: number; h: number; title: string }) {
  const tall = h > w;
  return (
    <video controls playsInline preload="metadata" poster={poster} src={src} width={w} height={h} aria-label={title}
      className={`rounded-xl bg-panel ${tall ? "mx-auto max-h-[82vh] w-auto" : "h-auto w-full"}`} />
  );
}
