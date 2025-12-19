-- CreateTable
CREATE TABLE "portfolio_entries" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "video_name" TEXT NOT NULL,
    "video_url" TEXT,
    "description" TEXT NOT NULL,
    "technologies" TEXT,
    "project_type" TEXT NOT NULL DEFAULT 'personal',
    "project_types" TEXT,
    "priority" TEXT NOT NULL DEFAULT 'media',
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL
);
