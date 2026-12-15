import { notFound } from "next/navigation";
import ProjectPage from "@/components/ProjectPage";
import { getProject, projects } from "@/content/projects";
import { projectMeta } from "@/content/meta";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: Props) {
  const p = getProject((await params).slug);
  return p ? projectMeta(p, "en") : {};
}
export default async function Page({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  return <ProjectPage p={p} locale="en" />;
}
