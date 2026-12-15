import Link from "next/link";
import LoopVideo from "./LoopVideo";
import { loop, poster, projectPath, type Locale, type Project } from "@/content/projects";

export default function Card({ p, locale, size = "lg", section }: { p: Project; locale: Locale; size?: "lg" | "sm"; section: string }) {
  const lp = loop(p);
  const img = poster(p);
  const media = size === "lg" ? "aspect-[4/5]" : "aspect-[16/10]";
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
        <h3 data-fid="título" className={`mt-4 font-display font-semibold leading-tight tracking-tight group-hover:text-lime ${size === "lg" ? "text-2xl" : "text-lg"}`}>
          {p.title}
        </h3>
      </Link>
      <p data-fid="texto" className={`mt-2 text-dim ${size === "lg" ? "text-[15px] leading-relaxed" : "text-sm leading-snug line-clamp-3"}`}>
        {p.summary[locale]}
      </p>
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
