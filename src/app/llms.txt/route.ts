import { featured, fresh, poster, projectPath, projects, TAGS, videoUrl } from "@/content/projects";
import { awards, education, experience, person, SITE_URL } from "@/content/site";
import { mmss } from "@/content/schema";

export const dynamic = "force-static";

const abs = (u: string) => (u.startsWith("http") ? u : SITE_URL + u);

export function GET() {
  const line = (p: (typeof projects)[number]) =>
    [
      `### #${p.id} ${p.title}`,
      `- Page: ${SITE_URL}${projectPath(p, "pt")} (EN: ${SITE_URL}${projectPath(p, "en")})`,
      `- PT: ${p.summary.pt}${p.details ? " " + p.details.pt : ""}`,
      `- EN: ${p.summary.en}${p.details ? " " + p.details.en : ""}`,
      p.tags.length ? `- Type: ${p.tags.map((t) => TAGS[t].en).join(", ")}` : null,
      p.tech.length ? `- Tech: ${p.tech.join(", ")}` : null,
      p.year ? `- Year: ${p.year}` : null,
      videoUrl(p) ? `- Video: ${abs(videoUrl(p)!)}${p.media.type === "file" ? ` (${mmss(p.media.duration)})` : ""}` : null,
      p.link ? `- Live version: ${p.link.url}` : null,
      `- Thumbnail: ${abs(poster(p))}`,
    ].filter(Boolean).join("\n");

  const body = `# ${person.fullName} (Marcos Pires)

> Unity developer in ${person.city}, ${person.region}, Brazil. Games, augmented reality and virtual reality for trade shows, museums and brands, since ${person.since}. ${projects.length} projects below, almost all with a video. Site languages: Portuguese (default) and English (/en).

Contact: ${person.email} · LinkedIn: ${person.linkedin}
Resume: ${SITE_URL}/curriculo (PT), ${SITE_URL}/en/resume (EN), PDF ${SITE_URL}${person.resumePdf.en}
Main tools: ${person.stack.join(", ")}

## Experience
${experience.map((e) => `- ${e.from}-${e.to ?? "present"}: ${e.org}. ${e.en}`).join("\n")}

## Education
${education.map((e) => `- ${e.en}`).join("\n")}

## Awards
${awards.map((a) => `- ${a.en}`).join("\n")}

## Newest work
${fresh.map((p) => `- #${p.id} ${p.title}: ${SITE_URL}${projectPath(p, "en")}`).join("\n")}

## Highlights (picked by Marcos)
${featured.map((p) => `- #${p.id} ${p.title}: ${SITE_URL}${projectPath(p, "en")}`).join("\n")}

## All projects
Ids (#n) are stable and are used to refer to a project.

${projects.map(line).join("\n\n")}
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
