import { poster, projectPath, videoUrl, TAGS, type Locale, type Project } from "./projects";
import { awards, education, person, SITE_URL } from "./site";

const abs = (u: string) => (u.startsWith("http") ? u : `${SITE_URL}${u}`);
export const isoDuration = (s: number) => `PT${Math.floor(s / 60)}M${Math.round(s % 60)}S`;
export const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;

export const personLd = (l: Locale) => ({
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: person.fullName,
  alternateName: person.name,
  jobTitle: l === "pt" ? "Desenvolvedor Unity (jogos, AR e VR)" : "Unity developer (games, AR and VR)",
  email: `mailto:${person.email}`,
  url: SITE_URL,
  image: abs("/images/profile.jpg"),
  address: { "@type": "PostalAddress", addressLocality: person.city, addressRegion: person.region, addressCountry: person.country },
  sameAs: [person.linkedin],
  knowsAbout: person.stack,
  knowsLanguage: ["pt-BR", "en"],
  alumniOf: [
    { "@type": "EducationalOrganization", name: "CEFET-MG" },
    { "@type": "EducationalOrganization", name: "SENAI-SP" },
    { "@type": "EducationalOrganization", name: "PUC Minas" },
  ],
  award: awards.map((a) => a[l]),
  hasCredential: education.map((e) => ({ "@type": "EducationalOccupationalCredential", name: e[l] })),
});

export function videoLd(p: Project, l: Locale) {
  if (p.media.type === "image") return undefined;
  const base = { "@type": "VideoObject", name: p.title, description: p.summary[l], thumbnailUrl: abs(poster(p)) };
  if (p.media.type === "youtube")
    return { ...base, embedUrl: `https://www.youtube-nocookie.com/embed/${p.media.id}`, url: videoUrl(p) };
  return {
    ...base, contentUrl: abs(videoUrl(p)!), duration: isoDuration(p.media.duration),
    width: p.media.w, height: p.media.h, encodingFormat: "video/mp4",
  };
}

export const projectLd = (p: Project, l: Locale) => ({
  "@type": "CreativeWork",
  "@id": `${SITE_URL}${projectPath(p, l)}#work`,
  identifier: `#${p.id}`,
  name: p.title,
  url: `${SITE_URL}${projectPath(p, l)}`,
  description: [p.summary[l], p.details?.[l]].filter(Boolean).join(" "),
  inLanguage: l === "pt" ? "pt-BR" : "en",
  creator: { "@id": `${SITE_URL}/#person` },
  genre: p.tags.map((t) => TAGS[t][l]),
  keywords: p.tech.join(", ") || undefined,
  ...(p.year ? { dateCreated: String(p.year) } : {}),
  image: abs(poster(p)),
  video: videoLd(p, l),
  ...(p.link ? { sameAs: p.link.url } : {}),
});
