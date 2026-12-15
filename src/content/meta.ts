import type { Metadata } from "next";
import { poster, projectPath, projects, type Locale, type Project } from "./projects";
import { t } from "./site";

const desc = {
  pt: `Marcos Pires, desenvolvedor Unity em Recife, PE. Jogos, realidade aumentada e realidade virtual para feiras, museus e marcas, desde 2011. ${projects.length} projetos.`,
  en: `Marcos Pires, Unity developer in Recife, Brazil. Games, augmented reality and virtual reality for trade shows, museums and brands since 2011. ${projects.length} projects.`,
};

export function homeMeta(l: Locale): Metadata {
  const title = l === "pt" ? "Marcos Pires · Jogos, AR e VR em Unity" : "Marcos Pires · Games, AR and VR in Unity";
  const d = desc[l].replace("41", String(projects.length));
  return {
    title: { absolute: title },
    description: d,
    alternates: { canonical: l === "pt" ? "/" : "/en", languages: { "pt-BR": "/", en: "/en" } },
    openGraph: { title, description: d, url: l === "pt" ? "/" : "/en", siteName: "Marcos Pires", type: "profile", locale: l === "pt" ? "pt_BR" : "en_US", images: [{ url: "/og.jpg", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title, description: d, images: ["/og.jpg"] },
  };
}

export function projectMeta(p: Project, l: Locale): Metadata {
  const d = p.summary[l];
  return {
    title: p.title,
    description: d,
    alternates: { canonical: projectPath(p, l), languages: { "pt-BR": projectPath(p, "pt"), en: projectPath(p, "en") } },
    openGraph: { title: `${p.title} · Marcos Pires`, description: d, url: projectPath(p, l), type: "video.other", images: [poster(p)] },
    twitter: { card: "summary_large_image", title: p.title, description: d, images: [poster(p)] },
    other: { "project-id": `#${p.id}` },
  };
}
export { t };
