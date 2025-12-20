"use client";

import type { PortfolioEntry } from "@/app/lib/definitions";
import { getMediaType, toYouTubeEmbed } from "@/app/lib/utils";
import { useState, type KeyboardEvent } from "react";
import { useTranslation } from "@/app/lib/i18n-client";

export function ProjectCard({ entry }: { entry: PortfolioEntry }) {
  const [open, setOpen] = useState(false);
  const { t } = useTranslation();

  const handleOpen = () => setOpen(true);
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setOpen(true);
    }
  };

  return (
    <>
      <div
        role="button"
        tabIndex={0}
        onClick={handleOpen}
        onKeyDown={handleKeyDown}
        className="group flex h-full max-h-[78vh] flex-col overflow-hidden rounded-lg border bg-white p-4 shadow-md transition duration-150 hover:-translate-y-0 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500 dark:border-zinc-800 dark:bg-zinc-900/70"
      >
        <h2 className="mb-3 line-clamp-2 text-xl font-bold leading-tight">
          {entry.title}
        </h2>
        {entry.mediaUrl && (
          <ProjectMedia url={entry.mediaUrl} title={entry.title} t={t} />
        )}
        <p className="mb-2 line-clamp-3 text-sm text-zinc-700 dark:text-zinc-300">
          {entry.description}
        </p>
        <span className="mt-auto text-xs font-semibold text-blue-600 opacity-0 transition group-hover:opacity-100 dark:text-blue-300">
          {t("project.openFull")}
        </span>
      </div>

      {open && (
        <ProjectDialog entry={entry} onClose={() => setOpen(false)} t={t} />
      )}
    </>
  );
}

function ProjectMedia({
  url,
  title,
  variant = "card",
  t,
}: {
  url: string;
  title: string;
  variant?: "card" | "dialog";
  t: (key: string, fallback?: string) => string;
}) {
  const [failed, setFailed] = useState(false);
  const kind = getMediaType(url);
  if (!kind) return null;
  if (failed) {
    return (
      <div className="mb-4 rounded-lg border border-dashed border-zinc-300 bg-zinc-50 p-4 text-sm text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900/50 dark:text-zinc-300">
        {t("project.mediaError")}
      </div>
    );
  }

  if (kind === "youtube") {
    return (
      <div
        className={`${variant === "card" ? "mb-4 max-h-[50vh]" : "mb-2"} ${getAspectRatioClass(url)} w-full overflow-hidden rounded-lg bg-black`}
      >
        <iframe
          className="h-full w-full"
          src={toYouTubeEmbed(url)}
          title={title}
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    );
  }

  if (kind === "video") {
    return (
      <div
        className={`${variant === "card" ? "mb-4" : "mb-2"} overflow-hidden rounded-lg bg-black`}
      >
        <video
          className={`${variant === "dialog" ? "max-h-[75vh] w-full object-contain" : "max-h-[50vh] w-full object-contain"} rounded-lg`}
          src={url}
          controls
          preload="metadata"
          playsInline
          onError={() => setFailed(true)}
        />
      </div>
    );
  }

  // image
  return (
    <div
      className={`${variant === "card" ? "mb-4" : "mb-2"} overflow-hidden rounded-lg bg-black/5 dark:bg-white/5`}
    >
      <img
        src={url}
        alt={title}
        className={`${variant === "dialog" ? "max-h-[75vh] w-full object-contain" : "max-h-[50vh] w-full object-contain"} rounded-lg`}
        loading="lazy"
        onError={() => setFailed(true)}
      />
    </div>
  );
}

function ProjectDialog({
  entry,
  onClose,
  t,
}: {
  entry: PortfolioEntry;
  onClose: () => void;
  t: (key: string, fallback?: string) => string;
}) {
  const hasCategories = entry.projectCategories?.length;
  const hasTechnologies = entry.technologies?.length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-6xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 shadow-sm transition hover:scale-105 hover:border-zinc-300 hover:text-zinc-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-700"
          aria-label={t("project.close")}
        >
          ×
        </button>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col gap-3">
            {entry.mediaUrl && (
              <ProjectMedia
                url={entry.mediaUrl}
                title={entry.title}
                variant="dialog"
                t={t}
              />
            )}
          </div>

          <div className="flex flex-col gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-300">
                {t("project.highlight")}
              </p>
              <h2 className="mt-1 text-2xl font-bold leading-snug text-zinc-900 dark:text-zinc-50">
                {entry.title}
              </h2>
            </div>

            <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
              {entry.description}
            </p>

            {hasCategories ? (
              <div className="flex flex-wrap gap-2 text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                {entry.projectCategories.map((category) => (
                  <span
                    key={category}
                    className="rounded-full bg-blue-50 px-3 py-1 text-blue-700 dark:bg-blue-900/40 dark:text-blue-200"
                  >
                    {category}
                  </span>
                ))}
              </div>
            ) : null}

            {hasTechnologies ? (
              <div className="flex flex-wrap gap-2 text-xs text-zinc-700 dark:text-zinc-300">
                {entry.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-zinc-100 px-3 py-1 font-semibold dark:bg-zinc-800/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

function getAspectRatioClass(url: string) {
  const normalized = url.toLowerCase();
  const isPortrait = [
    "9x16",
    "9-16",
    "9_16",
    "vertical",
    "portrait",
    "shorts",
  ].some((token) => normalized.includes(token));

  return isPortrait ? "aspect-[9/16]" : "aspect-video";
}
