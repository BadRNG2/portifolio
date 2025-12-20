import type { PortfolioEntry, PortfolioFilters, Priority } from "./definitions";
import { prisma } from "./prisma";

type PrismaPortfolio = Awaited<
  ReturnType<typeof prisma.portfolioEntry.findMany>
>[number];

const priorityWeight: Record<Priority, number> = {
  alta: 0,
  media: 1,
  baixa: 2,
  "0": 3,
};

const toStringArray = (value: unknown): string[] => {
  if (Array.isArray(value)) return value.map(String).filter(Boolean);
  if (typeof value === "string" && value.trim()) {
    return value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
};

const normalizeEntry = (entry: PrismaPortfolio): PortfolioEntry => {
  return {
    id: entry.id,
    title: entry.title,
    mediaUrl: entry.mediaUrl ?? "",
    description: entry.description,
    technologies: toStringArray(entry.technologies),
    projectType: entry.projectType,
    projectCategories: toStringArray(entry.projectCategories),
    priority: entry.priority as Priority,
    createdAt: entry.createdAt.toISOString(),
    updatedAt: entry.updatedAt.toISOString(),
  };
};

export async function getPortfolioEntries(
  filters: PortfolioFilters = {},
): Promise<PortfolioEntry[]> {
  const { projectType, category, limit, sort = "priority" } = filters;

  const rows = await prisma.portfolioEntry.findMany();
  let items: PortfolioEntry[] = rows.map(normalizeEntry);

  if (projectType) {
    items = items.filter((entry) => entry.projectType === projectType);
  }

  if (category) {
    items = items.filter((entry) => entry.projectCategories.includes(category));
  }

  if (sort === "priority") {
    items = [...items].sort((a, b) => {
      const diff = priorityWeight[a.priority] - priorityWeight[b.priority];
      if (diff !== 0) return diff;
      return b.createdAt.localeCompare(a.createdAt);
    });
  } else {
    items = [...items].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  if (limit && limit > 0) {
    return items.slice(0, limit);
  }

  return items;
}

export async function getPortfolioEntryById(
  id: number,
): Promise<PortfolioEntry | undefined> {
  const row = await prisma.portfolioEntry.findUnique({ where: { id } });
  return row ? normalizeEntry(row) : undefined;
}

export async function getPortfolioEntriesCount(
  filters: Omit<PortfolioFilters, "limit" | "sort"> = {},
): Promise<number> {
  const { projectType, category } = filters;
  const rows = await prisma.portfolioEntry.findMany();
  let items: PortfolioEntry[] = rows.map(normalizeEntry);
  if (projectType) {
    items = items.filter((entry) => entry.projectType === projectType);
  }

  if (category) {
    items = items.filter((entry) => entry.projectCategories.includes(category));
  }
  return items.length;
}

export const PORTFOLIO_ENTRIES_PER_PAGE = 6;

export async function getPortfolioEntriesByPage(
  page: number,
  filters: Omit<PortfolioFilters, "limit" | "sort"> = {},
): Promise<PortfolioEntry[]> {
  const { projectType, category } = filters;
  const rows = await prisma.portfolioEntry.findMany();
  let items: PortfolioEntry[] = rows.map(normalizeEntry);
  if (projectType) {
    items = items.filter((entry) => entry.projectType === projectType);
  }
  if (category) {
    items = items.filter((entry) => entry.projectCategories.includes(category));
  }
  const startIndex = (page - 1) * PORTFOLIO_ENTRIES_PER_PAGE;
  return items.slice(startIndex, startIndex + PORTFOLIO_ENTRIES_PER_PAGE);
}

export async function getPortfolioEntriesPages(
  filters: Omit<PortfolioFilters, "limit" | "sort"> = {},
): Promise<number> {
  const totalEntries = await getPortfolioEntriesCount(filters);
  return Math.ceil(totalEntries / PORTFOLIO_ENTRIES_PER_PAGE);
}
