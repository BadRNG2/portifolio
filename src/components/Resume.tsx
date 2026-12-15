import Header from "./Header";
import Footer from "./Footer";
import JsonLd from "./JsonLd";
import { awards, education, experience, person, t } from "@/content/site";
import { personLd } from "@/content/schema";
import type { Locale } from "@/content/projects";

const skills = {
  pt: ["Unity3D para PC, web, mobile, VR e AR", "C#, PHP, JavaScript, HTML", "MySQL", "Inglês avançado (escrita, leitura e conversação)"],
  en: ["Unity3D for PC, web, mobile, VR and AR", "C#, PHP, JavaScript, HTML", "MySQL", "Advanced English (writing, reading, listening)"],
};

export default function Resume({ locale: l }: { locale: Locale }) {
  return (
    <div lang={l === "pt" ? "pt-BR" : "en"}>
      <JsonLd data={{ "@context": "https://schema.org", ...personLd(l) }} />
      <Header locale={l} alt={l === "pt" ? "/en/resume" : "/curriculo"} />
      <main data-fid="Currículo" className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
        <p className="label"><b>CV</b> / {person.city}</p>
        <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">{person.fullName}</h1>
        <p className="mt-4 text-dim">
          <a className="hover:text-bone" href={`mailto:${person.email}`}>{person.email}</a> · <a className="hover:text-bone" href={person.linkedin} rel="me noopener">LinkedIn</a> · <a className="text-lime hover:underline" href={person.resumePdf[l]}>PDF</a>
        </p>
        <p className="mt-8 text-lg leading-relaxed">{t(l, "aboutBody")}</p>
        {[
          [t(l, "experienceTitle"), experience.map((e) => `${e.from}–${e.to ?? t(l, "now")} · ${e.org}. ${e[l]}`)],
          [t(l, "educationTitle"), education.map((e) => e[l])],
          [l === "pt" ? "Habilidades" : "Skills", skills[l]],
          [t(l, "awardsTitle"), awards.map((a) => a[l])],
        ].map(([h, items]) => (
          <section key={h as string} className="mt-12" data-fid={h as string}>
            <h2 className="label">{h}</h2>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {(items as string[]).map((x) => <li key={x} className="py-3 leading-relaxed">{x}</li>)}
            </ul>
          </section>
        ))}
      </main>
      <Footer />
    </div>
  );
}
