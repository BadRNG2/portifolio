import Link from "next/link";
import Header from "./Header";
import Footer from "./Footer";
import Card from "./Card";
import HeroWall from "./HeroWall";
import LoopVideo from "./LoopVideo";
import JsonLd from "./JsonLd";
import ProjectIndex, { type Row } from "./ProjectIndex";
import { featured, fresh, getProject, loop, poster, projectPath, projects, spotlight, TAGS, type Locale, type Tag } from "@/content/projects";
import { awards, education, experience, person, SITE_URL, t } from "@/content/site";
import { mmss, personLd, projectLd } from "@/content/schema";

const WALL = [
  ["velocidade-maxima-vaccinar", "elos-do-patrimonio-guia-virtual", "maquete-virtual-usiminas"],
  ["desafio-genyx", "realidade-mista-glp", "sorrisometro"],
  ["treinamento-vr-vallourec", "casa-inteligente-vivo", "tunel-do-tempo"],
].map((c) => c.map((s) => getProject(s)!));

function SectionHead({ n, title, note, id }: { n: string; title: string; note?: string; id?: string }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
      <div>
        <p className="label mb-3" aria-hidden><b>{n}</b> / {title}</p>
        <h2 id={id} className="font-display text-4xl font-bold tracking-tight sm:text-5xl">{title}</h2>
      </div>
      {note && <p className="max-w-sm text-dim">{note}</p>}
    </div>
  );
}

export default function Home({ locale: l }: { locale: Locale }) {
  const alt = l === "pt" ? "/en" : "/";
  const fid = (n: string, k: string) => `${n} ${t("pt", k)}`; // feedback ids stay in Portuguese in both languages
  const key = (p: (typeof projects)[number]) => (p.fresh ? p.fresh - 10 : p.rank ?? 99);
  const rows: Row[] = [...projects].sort((a, b) => key(a) - key(b) || b.id - a.id).map((p) => ({
    id: p.id, title: p.title, href: projectPath(p, l), img: poster(p), summary: p.summary[l],
    tags: p.tags, tech: p.tech, yt: p.media.type === "youtube",
    length: p.media.type === "file" ? mmss(p.media.duration) : undefined,
  }));
  const filters = (Object.keys(TAGS) as Tag[]).map((k) => [k, TAGS[k][l]] as [string, string]);
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      personLd(l),
      { "@type": "WebSite", "@id": `${SITE_URL}/#site`, url: SITE_URL, name: "Marcos Pires", inLanguage: ["pt-BR", "en"], author: { "@id": `${SITE_URL}/#person` } },
      { "@type": "ProfilePage", url: `${SITE_URL}${l === "pt" ? "/" : "/en"}`, inLanguage: l === "pt" ? "pt-BR" : "en", mainEntity: { "@id": `${SITE_URL}/#person` } },
      { "@type": "ItemList", name: t(l, "indexTitle"), numberOfItems: projects.length,
        itemListElement: rows.map((r, i) => ({ "@type": "ListItem", position: i + 1, item: projectLd(getProject(r.href.split("/").pop()!)!, l) })) },
    ],
  };

  return (
    <div lang={l === "pt" ? "pt-BR" : "en"}>
      <JsonLd data={ld} />
      <Header locale={l} alt={alt} />
      <main>
        {/* 01 hero */}
        <section data-fid="01 Abertura" className="grain relative overflow-hidden">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-12 sm:px-8 lg:grid-cols-12 lg:items-center lg:pt-8">
            <div className="lg:col-span-7">
              <p className="label"><b>01</b> / {t(l, "eyebrow")}</p>
              <h1 data-fid="título" className="mt-6 font-display text-[2.6rem] font-bold leading-[0.98] tracking-[-0.03em] sm:text-6xl xl:text-7xl">
                {t(l, "headline")}
              </h1>
              <p data-fid="texto" className="mt-6 max-w-xl text-lg text-dim">{t(l, "lede", { n: projects.length })}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#destaques" className="rounded-full bg-lime px-5 py-3 text-sm font-semibold text-ink transition hover:-translate-y-0.5">{t(l, "ctaWork")}</a>
                <Link href={l === "pt" ? "/curriculo" : "/en/resume"} className="rounded-full border border-line px-5 py-3 text-sm font-semibold hover:border-bone">{t(l, "ctaResume")}</Link>
              </div>
              <dl data-fid="números" className="mt-12 grid max-w-xl grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-6 sm:grid-cols-4">
                {[[String(person.since), t(l, "factSince")], [String(projects.length), t(l, "factCount")], ["Quest 3", t(l, "factTools")], ["2º", t(l, "factJam")]].map(([a, b]) => (
                  <div key={b}><dt className="sr-only">{b}</dt><dd className="font-display text-2xl font-bold">{a}</dd><dd className="mt-1 text-xs leading-snug text-dim">{b}</dd></div>
                ))}
              </dl>
            </div>
            <div className="lg:col-span-5" data-fid="vídeos do topo"><HeroWall cols={WALL} /></div>
          </div>
        </section>

        {/* 02 new */}
        <section id="novos" data-fid={fid("02", "newTitle")} className="mx-auto max-w-7xl px-5 pt-20 sm:px-8">
          <SectionHead n="02" title={t(l, "newTitle")} note={t(l, "newNote")} />
          {(() => {
            const [top, ...others] = fresh;
            const sec = fid("02", "newTitle");
            return (
              <>
                <article data-fid={`${sec} > #${top.id} ${top.title}`} className="group grid gap-8 lg:grid-cols-12 lg:items-center">
                  <Link href={projectPath(top, l)} className="block lg:col-span-8">
                    <div data-fid="vídeo" className="relative aspect-video overflow-hidden rounded-xl bg-panel">
                      <LoopVideo src={loop(top)!} poster={poster(top)} alt={top.title}
                        className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]" />
                      <span className="absolute left-3 top-3 rounded-full bg-ink/75 px-2 py-0.5 font-mono text-[11px] text-lime backdrop-blur">#{top.id}</span>
                    </div>
                  </Link>
                  <div className="lg:col-span-4">
                    <h3 data-fid="título" className="font-display text-4xl font-bold tracking-tight">
                      <Link href={projectPath(top, l)} className="hover:text-lime">{top.title}</Link>
                    </h3>
                    <p data-fid="texto" className="mt-4 text-lg leading-relaxed text-dim">{top.summary[l]}</p>
                    {top.details && <p data-fid="detalhes" className="mt-3 text-[15px] leading-relaxed text-dim">{top.details[l]}</p>}
                  </div>
                </article>
                <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2">
                  {others.map((p) => <Card key={p.id} p={p} locale={l} size="wide" section={sec} />)}
                </div>
              </>
            );
          })()}
        </section>

        {/* 03 featured */}
        <section id="destaques" data-fid={fid("03", "featuredTitle")} className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <SectionHead n="03" title={t(l, "featuredTitle")} note={t(l, "featuredNote")} />
          <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => <Card key={p.id} p={p} locale={l} section={fid("03", "featuredTitle")} />)}
          </div>
        </section>

        {/* 04 more */}
        <section data-fid={fid("04", "moreTitle")} className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
          <SectionHead n="04" title={t(l, "moreTitle")} />
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {spotlight.map((p) => <Card key={p.id} p={p} locale={l} size="sm" section={fid("04", "moreTitle")} />)}
          </div>
        </section>

        {/* 05 index */}
        <section id="projetos" data-fid={fid("05", "indexTitle")} className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
          <SectionHead n="05" title={t(l, "indexTitle")} />
          <ProjectIndex rows={rows} filters={filters} allLabel={t(l, "filterAll")} />
        </section>

        {/* 06 about */}
        <section id="sobre" data-fid={fid("06", "aboutTitle")} className="border-t border-line bg-panel/40">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="label"><b>06</b> / {t(l, "aboutTitle")}</p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/profile.jpg" alt={person.fullName} width={320} height={320} loading="lazy"
                className="mt-6 aspect-square w-40 rounded-xl object-cover grayscale" data-fid="foto" />
              <h2 className="mt-6 font-display text-3xl font-bold tracking-tight">{person.fullName}</h2>
              <p data-fid="texto" className="mt-4 text-lg leading-relaxed text-dim">{t(l, "aboutBody")}</p>
            </div>
            <div className="grid gap-10 sm:grid-cols-2 lg:col-span-7">
              <div data-fid="experiência" className="sm:col-span-2">
                <h3 className="label">{t(l, "experienceTitle")}</h3>
                <ul className="mt-4 divide-y divide-line border-y border-line">
                  {experience.map((e) => (
                    <li key={e.org} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr]">
                      <span className="font-mono text-sm text-dim">{e.from} · {e.to ?? t(l, "now")}</span>
                      <span><b className="font-semibold">{e.org}.</b> <span className="text-dim">{e[l]}</span></span>
                    </li>
                  ))}
                </ul>
              </div>
              <div data-fid="formação">
                <h3 className="label">{t(l, "educationTitle")}</h3>
                <ul className="mt-4 space-y-3 text-sm text-dim">{education.map((e) => <li key={e.pt}>{e[l]}</li>)}</ul>
              </div>
              <div data-fid="prêmios">
                <h3 className="label">{t(l, "awardsTitle")}</h3>
                <ul className="mt-4 space-y-3 text-sm text-dim">{awards.map((a) => <li key={a.pt}>{a[l]}</li>)}</ul>
              </div>
            </div>
          </div>
        </section>

        {/* 07 contact */}
        <section id="contato" data-fid={fid("07", "contactTitle")} className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <p className="label"><b>07</b> / {t(l, "contactTitle")}</p>
          <h2 className="mt-6 max-w-3xl font-display text-4xl font-bold tracking-tight sm:text-6xl">{t(l, "contactBody")}</h2>
          <ul className="mt-10 flex flex-wrap gap-3 text-sm font-semibold">
            <li><a className="block rounded-full bg-lime px-5 py-3 text-ink" href={`mailto:${person.email}`}>{person.email}</a></li>
            <li><a className="block rounded-full border border-line px-5 py-3 hover:border-bone" href={person.whatsapp} target="_blank" rel="noopener">WhatsApp</a></li>
            <li><a className="block rounded-full border border-line px-5 py-3 hover:border-bone" href={person.linkedin} target="_blank" rel="me noopener">LinkedIn</a></li>
            <li><a className="block rounded-full border border-line px-5 py-3 hover:border-bone" href={person.resumePdf[l]}>{t(l, "ctaResume")} (PDF)</a></li>
          </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
}
