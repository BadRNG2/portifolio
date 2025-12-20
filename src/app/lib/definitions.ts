export type Priority = "alta" | "media" | "baixa" | "0";

export type ProjectType = "personal" | "web" | "vr" | string;

export interface PortfolioEntry {
  id: number;
  title: string;
  mediaUrl: string;
  description: string;
  technologies: string[];
  projectType: ProjectType;
  projectCategories: string[];
  priority: Priority;
  createdAt: string;
  updatedAt: string;
}

export interface PortfolioFilters {
  projectType?: string;
  category?: string;
  limit?: number;
  sort?: "priority" | "date";
}

export type PortfolioEntryTable = {
  id: number;
  title: string;
  mediaUrl: string;
  description: string;
  technologies: string[];
  projectType: ProjectType;
  priority: Priority;
};
