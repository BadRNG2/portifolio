import Link from "next/link";
import Header from "./Header";
import Footer from "./Footer";
import Card from "./Card";
import JsonLd from "./JsonLd";
import { FileVideo, YouTube } from "./Player";
import { fresh, poster, projectPath, projects, ranked, TAGS, videoUrl, type Locale, type Project } from "@/content/projects";
import { SITE_URL, home, t } from "@/content/site";
import { mmss, personLd, projectLd } from "@/content/schema";

// reading order for prev/next: highlights first, then the rest by id
const order = [...fresh, ...ranked, ...projects.filter((p) => !p.rank && !p.fresh).sort((a, b) => b.id - a.id)];

export default function ProjectPage({ p, locale: l }: { p: Project; locale: Locale }) {
  const i = order.indexOf(p);
  const prev = order[(i - 1 + order.length) % order.length];
  const next = order[(i + 1) % order.length];
  const others = order.filter((x) => x !== p && x.tags.some((tg) => p.tags.includes(tg))).slice(0, 3);
  const fid = `Projeto #${p.id} ${p.title}`;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { ...projectLd(p, l), mainEntityOfPage: `${SITE_URL}${projectPath(p, l)}` },
      personLd(l),
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Marcos Pires", item: `${SITE_URL}${home(l)}` },
        { "@type": "ListItem", position: 2, name: p.title, item: `${SITE_URL}${projectPath(p, l)}` },
      ] },
    ],
  };
  return (
    <div lang={l === "pt" ? "pt-BR" : "en"}>
      <JsonLd data={ld} />
      <Header locale={l} alt={projectPath(p, l === "pt" ? "en" : "pt")} />
      <main className="mx-auto max-w-7xl px-5 pb-24 pt-8 sm:px-8">
        <nav className="label" aria-label="Breadcrumb">
          <Link href={`${home(l)}#projetos`} className="hover:text-bone">← {t(l, "back")}</Link>
        </nav>
        <article data-fid={fid} className="mt-8 grid gap-10 lg:grid-cols-12">
          <div data-fid="vídeo" className="lg:col-span-7">
            {p.media.type === "youtube"
              ? <YouTube id={p.media.id} short={p.media.short} title={p.title} label={t(l, "play")} />
              : p.media.type === "image"
                // eslint-disable-next-line @next/next/no-img-element
                ? <img src={poster(p)} alt={p.title} width={p.media.w} height={p.media.h} className="w-full rounded-xl border border-line" />
                : <FileVideo src={videoUrl(p)!} poster={poster(p)} w={p.media.w} h={p.media.h} title={p.title} />}
          </div>
          <div className="lg:col-span-5">
            <p className="label"><b>#{p.id}</b> / {p.tags.map((tg) => TAGS[tg][l]).join(" · ")}</p>
            <h1 data-fid="título" className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{p.title}</h1>
            <p data-fid="texto" className="mt-6 text-lg leading-relaxed">{p.summary[l]}</p>
            {p.details && <p data-fid="detalhes" className="mt-4 leading-relaxed text-dim">{p.details[l]}</p>}
            <dl data-fid="ficha" className="mt-8 grid grid-cols-[7rem_1fr] gap-y-3 border-t border-line pt-6 text-sm">
              {p.tech.length > 0 && (<><dt className="text-dim">{t(l, "tech")}</dt><dd>{p.tech.join(", ")}</dd></>)}
              <dt className="text-dim">{t(l, "type")}</dt><dd>{p.tags.map((tg) => TAGS[tg][l]).join(", ")}</dd>
              {p.year && (<><dt className="text-dim">{t(l, "year")}</dt><dd>{p.year}</dd></>)}
              {p.media.type === "file"
                ? (<><dt className="text-dim">{t(l, "length")}</dt><dd>{mmss(p.media.duration)}</dd></>)
                : p.media.type === "image" ? null
                : (<><dt className="text-dim">YouTube</dt><dd><a className="underline decoration-line underline-offset-4 hover:text-lime" href={videoUrl(p)} target="_blank" rel="noopener">{t(l, "openYoutube")}</a></dd></>)}
            </dl>
            {p.link && (
              <a data-fid="link" href={p.link.url} target="_blank" rel="noopener"
                className="mt-8 inline-block rounded-full bg-lime px-5 py-3 text-sm font-semibold text-ink transition hover:-translate-y-0.5">
                {p.link.label[l]} ↗
              </a>
            )}
            <div className="mt-10 flex justify-between gap-4 border-t border-line pt-6 text-sm">
              <Link href={projectPath(prev, l)} className="text-dim hover:text-bone">← {t(l, "prev")}<span className="block text-bone">{prev.title}</span></Link>
              <Link href={projectPath(next, l)} className="text-right text-dim hover:text-bone">{t(l, "next")} →<span className="block text-bone">{next.title}</span></Link>
            </div>
          </div>
        </article>
        {others.length > 0 && (
          <section className="mt-24" data-fid={`${fid} > relacionados`}>
            <p className="label mb-8">{t(l, "moreTitle")}</p>
            <div className="grid gap-x-6 gap-y-10 sm:grid-cols-3">
              {others.map((o) => <Card key={o.id} p={o} locale={l} size="sm" section={`${fid} > relacionados`} />)}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
