import {
    getPortfolioEntriesByPage
} from "@/app/lib/data";
import { ProjectCard } from "./projectcard";
import { PortfolioFilters } from "@/app/lib/definitions";

export async function ProjectCardTable({
  query,
  currentPage,
}: {
  query: Omit<PortfolioFilters, "limit" | "sort">;
  currentPage: number;
}) {
  const entries = await getPortfolioEntriesByPage(currentPage, query);

  return (
    <div className="mx-auto max-w-12xl px-4 sm:px-6 lg:px-8 pb-20 pl-2 pr-10 sm:pl-14 sm:pr-14">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {entries.map((entry) => (
          <ProjectCard key={entry.id} entry={entry} />
        ))}
      </div>
    </div>
  );
}