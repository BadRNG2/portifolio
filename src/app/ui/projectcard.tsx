"use client";

import type { PortfolioEntry } from "@/app/lib/definitions";
import { getMediaType, toYouTubeEmbed } from "@/app/lib/utils";
import { useState } from "react";

export function ProjectCard({ entry }: { entry: PortfolioEntry }) {
  return (
    <div className="flex h-full flex-col rounded-lg border bg-white p-6 shadow-md dark:border-zinc-800 dark:bg-zinc-900/70">
      <h2 className="mb-4 min-h-[3.25rem] text-2xl font-bold leading-tight">{entry.title}</h2>
      {entry.mediaUrl && <ProjectMedia url={entry.mediaUrl} title={entry.title} />}
      <p className="mb-4 min-h-[4.5rem] text-zinc-700 dark:text-zinc-300">{entry.description}</p>
    </div>
  );
}

function ProjectMedia({ url, title }: { url: string; title: string }) {
  const [failed, setFailed] = useState(false);
  const kind = getMediaType(url);
  if (!kind) return null;
  if (failed) {
    return (
      <div className="mb-4 rounded-lg border border-dashed border-zinc-300 bg-zinc-50 p-4 text-sm text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900/50 dark:text-zinc-300">
        Não foi possível carregar a mídia.
      </div>
    );
  }

  if (kind === "youtube") {
    return (
      <div className="mb-4 aspect-video w-full overflow-hidden rounded-lg">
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
      <div className="mb-4 overflow-hidden rounded-lg">
        <video
          className="h-auto w-full rounded-lg"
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
    <div className="mb-4 overflow-hidden rounded-lg">
      <img
        src={url}
        alt={title}
        className="h-auto w-full rounded-lg object-cover"
        loading="lazy"
        onError={() => setFailed(true)}
      />
    </div>
  );
}
