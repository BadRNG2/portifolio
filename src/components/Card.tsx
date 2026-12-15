import Link from "next/link";
import LoopVideo from "./LoopVideo";
import { loop, poster, projectPath, type Locale, type Project } from "@/content/projects";

export default function Card({ p, locale, size = "lg", section }: { p: Project; locale: Locale; size?: "lg" | "sm" | "wide"; section: string }) {
  const lp = loop(p);
  const img = poster(p);
  const media = size === "lg" ? "aspect-[4/5]" : size === "wide" ? "aspect-video" : "aspect-[16/10]";
  const big = size !== "sm";
  return (
    <article data-fid={`${section} > #${p.id} ${p.title}`} className="group">
      <Link href={projectPath(p, locale)} className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime">
        <div data-fid="vídeo" className={`relative overflow-hidden rounded-xl bg-panel ${media}`}>
          {lp ? (
            <LoopVideo src={lp} poster={img} hoverOnly={size === "sm"} alt={p.title}
              className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={img} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
          )}
          <span className="absolute left-3 top-3 rounded-full bg-ink/75 px-2 py-0.5 font-mono text-[11px] text-lime backdrop-blur">#{p.id}</span>
          {p.media.type === "youtube" && (
            <span className="absolute right-3 top-3 rounded-full bg-ink/75 px-2 py-0.5 font-mono text-[11px] text-dim backdrop-blur">YouTube</span>
          )}
        </div>
        <h3 data-fid="título" className={`mt-4 font-display font-semibold leading-tight tracking-tight group-hover:text-lime ${big ? "text-2xl" : "text-lg"}`}>
          {p.title}
        </h3>
      </Link>
      <p data-fid="texto" className={`mt-2 text-dim ${big ? "text-[15px] leading-relaxed" : "text-sm leading-snug line-clamp-3"}`}>
        {p.summary[locale]}
      </p>
      {size === "wide" && p.link && (
        <a data-fid="link" href={p.link.url} target="_blank" rel="noopener"
          className="mt-4 inline-block rounded-full border border-line px-4 py-2 text-sm font-semibold hover:border-lime hover:text-lime">
          {p.link.label[locale]} ↗
        </a>
      )}
      {size === "lg" && p.tech.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Tecnologia">
          {p.tech.map((x) => (
            <li key={x} className="rounded-full border border-line px-2 py-0.5 font-mono text-[11px] text-dim">{x}</li>
          ))}
        </ul>
      )}
    </article>
  );
}
