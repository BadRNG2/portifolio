import type { MetadataRoute } from "next";
import { projectPath, projects } from "@/content/projects";
import { SITE_URL } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => `${SITE_URL}${p}`;
  return [
    { url: u("/"), alternates: { languages: { en: u("/en") } }, priority: 1 },
    { url: u("/en"), alternates: { languages: { "pt-BR": u("/") } }, priority: 0.9 },
    { url: u("/curriculo"), alternates: { languages: { en: u("/en/resume") } } },
    { url: u("/en/resume"), alternates: { languages: { "pt-BR": u("/curriculo") } } },
    ...projects.flatMap((p) => [
      { url: u(projectPath(p, "pt")), alternates: { languages: { en: u(projectPath(p, "en")) } }, priority: p.rank ? 0.8 : 0.5 },
      { url: u(projectPath(p, "en")), alternates: { languages: { "pt-BR": u(projectPath(p, "pt")) } }, priority: p.rank ? 0.7 : 0.4 },
    ]),
  ];
}
