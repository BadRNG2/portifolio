import type { Metadata } from "next";
import { Suspense } from "react";
import { ProjectCardTableSkeleton } from "../ui/skeletons";
import Pagination from "../ui/pagination";
import { ProjectCardTable } from "../ui/projectcardtable";
import { getPortfolioEntriesPages } from "../lib/data";

export const metadata: Metadata = {
  title: "Projetos",
  description:
    "Lista de projetos de Marcos Pires com detalhes, stacks e links para código e demos.",
};

export default async function Page(props: {
  searchParams?: Promise<{
    query?: string;
    page?: string;
  }>;
}) {
  const searchParams = await props.searchParams;
  const currentPage = Number(searchParams?.page) || 1;
  return (
    <div className="flex flex-col items-center gap-2 text-center pt-20">
      <Suspense fallback={<ProjectCardTableSkeleton />}>
        <ProjectCardTable query={{}} currentPage={currentPage} />
      </Suspense>
      <Suspense fallback={null}>
        <Pagination totalPages={await getPortfolioEntriesPages({})} />
      </Suspense>
    </div>
  );
}
