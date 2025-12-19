import { PrismaClient } from "@prisma/client";
import { portfolioSeed } from "../src/app/seed/portfolio-entries";

const prisma = new PrismaClient();

async function main() {
  await prisma.portfolioEntry.deleteMany();

  await prisma.$transaction(
    portfolioSeed.map((entry) =>
      prisma.portfolioEntry.create({
        data: {
          id: entry.id,
          title: entry.title,
          mediaUrl: entry.mediaUrl,
          description: entry.description,
          technologies: (entry.technologies ?? []).join(","),
          projectType: entry.projectType,
          projectCategories: (entry.projectCategories ?? []).join(","),
          priority: entry.priority,
          createdAt: new Date(entry.createdAt),
          updatedAt: new Date(entry.updatedAt),
        },
      }),
    ),
  );
}

main()
  .catch((error) => {
    console.error("Seed failed", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
