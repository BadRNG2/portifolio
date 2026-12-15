"use client";
import Link from "next/link";
import { useState } from "react";

export type Row = { id: number; title: string; href: string; img: string; summary: string; tags: string[]; tech: string[]; length?: string; yt: boolean };

/** Every row is in the server HTML; the filter only hides rows, so crawlers still see the whole list. */
export default function ProjectIndex({ rows, filters, allLabel }: { rows: Row[]; filters: [string, string][]; allLabel: string }) {
  const [tag, setTag] = useState<string | null>(null);
  return (
    <div>
      <div role="group" aria-label="Filtro" className="flex flex-wrap gap-2" data-fid="filtros">
        {[[null, allLabel] as const, ...filters].map(([k, label]) => (
          <button key={label} type="button" onClick={() => setTag(k)} aria-pressed={tag === k}
            className={`rounded-full border px-3 py-1.5 text-sm transition ${tag === k ? "border-lime bg-lime text-ink" : "border-line text-dim hover:border-bone hover:text-bone"}`}>
            {label}
            <span className="ml-1.5 font-mono text-[11px] opacity-70">{k ? rows.filter((r) => r.tags.includes(k)).length : rows.length}</span>
          </button>
        ))}
      </div>
      <ol className="mt-8 divide-y divide-line border-y border-line">
        {rows.map((r) => (
          <li key={r.id} hidden={tag !== null && !r.tags.includes(tag)} data-fid={`#${r.id} ${r.title}`}>
            <Link href={r.href} className="group grid grid-cols-[4.5rem_1fr] items-center gap-4 py-4 sm:grid-cols-[3.5rem_6rem_1fr_auto] sm:gap-6">
              <span className="hidden font-mono text-xs text-lime sm:block">#{r.id}</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={r.img} alt="" loading="lazy" className="aspect-[4/3] w-full rounded-md bg-panel object-cover" />
              <span className="min-w-0">
                <span className="block font-display text-lg font-semibold leading-tight group-hover:text-lime">
                  <span className="mr-2 font-mono text-xs font-normal text-lime sm:hidden">#{r.id}</span>{r.title}
                </span>
                <span className="mt-1 block text-sm leading-snug text-dim line-clamp-2">{r.summary}</span>
              </span>
              <span className="hidden text-right font-mono text-xs text-dim sm:block">
                {r.tech.slice(0, 3).join(" · ") || " "}
                <span className="mt-1 block">{r.yt ? "YouTube" : r.length}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
