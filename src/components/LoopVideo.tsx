"use client";
import { useEffect, useRef } from "react";

/** Muted preview loop. Plays while on screen (or only on hover when hoverOnly), never with reduced motion. */
export default function LoopVideo({ src, poster, className, hoverOnly = false, alt }: {
  src: string; poster: string; className?: string; hoverOnly?: boolean; alt: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canHover = window.matchMedia("(hover: hover)").matches;
    const play = () => { v.play().catch(() => {}); };
    const stop = () => v.pause();
    if (hoverOnly && canHover) {
      const host = v.closest("a, article") ?? v;
      host.addEventListener("mouseenter", play);
      host.addEventListener("mouseleave", stop);
      return () => { host.removeEventListener("mouseenter", play); host.removeEventListener("mouseleave", stop); };
    }
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? play() : stop()), { threshold: 0.35 });
    io.observe(v);
    return () => io.disconnect();
  }, [hoverOnly]);
  return (
    <video ref={ref} className={className} src={src} poster={poster} muted loop playsInline preload="none"
      aria-label={alt} disablePictureInPicture />
  );
}
