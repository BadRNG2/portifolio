"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import clsx from "clsx";
import { useTranslation } from "@/app/lib/i18n-client";

const links = [
  { key: "nav.home", href: "/" },
  { key: "nav.projects", href: "/projects" },
  { key: "nav.resume", href: "/resume" },
  { key: "nav.contact", href: "/contact" },
];

export default function TopNav() {
  const pathname = usePathname();
  const { t, locale, setLocale } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const currentTitleKey =
    links.find((link) => link.href === pathname)?.key ?? "nav.brand";

  const toggleLocale = (next: "pt" | "en") => {
    if (next !== locale) setLocale(next);
  };

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex h-16 w-full items-center justify-center bg-zinc-900/80 px-3 text-sm backdrop-blur-lg sm:px-6">
      <div className="relative flex w-full max-w-6xl items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label={isMenuOpen ? t("nav.close") : t("nav.menu")}
            aria-expanded={isMenuOpen}
            className="flex h-11 w-11 items-center justify-center rounded-md border border-white/20 text-white transition hover:border-white/60 hover:bg-white/10 md:hidden"
          >
            <span className="sr-only">
              {isMenuOpen ? t("nav.close") : t("nav.menu")}
            </span>
            <div className="flex flex-col items-center gap-1.5">
              <span
                className={clsx(
                  "block h-0.5 w-6 rounded-full bg-white transition",
                  isMenuOpen && "translate-y-1 rotate-45",
                )}
              ></span>
              <span
                className={clsx(
                  "block h-0.5 w-6 rounded-full bg-white transition",
                  isMenuOpen && "opacity-0",
                )}
              ></span>
              <span
                className={clsx(
                  "block h-0.5 w-6 rounded-full bg-white transition",
                  isMenuOpen && "-translate-y-1 -rotate-45",
                )}
              ></span>
            </div>
          </button>

          <span className="rounded-md px-2 py-1 text-base font-bold uppercase tracking-tight text-white md:hidden">
            {t(currentTitleKey)}
          </span>
        </div>

        <div className="hidden items-center gap-2 sm:gap-3 md:gap-4 md:flex">
          {links.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              className={clsx(
                "whitespace-nowrap rounded-md px-3 py-2 text-base font-semibold transition duration-200 hover:bg-sky-100 hover:text-blue-600",
                {
                  "bg-white text-black": pathname === link.href,
                },
              )}
            >
              <p className="block">{t(link.key)}</p>
            </Link>
          ))}
        </div>

        <div className="hidden shrink-0 items-center gap-1 rounded-full border border-white/20 bg-white/10 p-1 text-[11px] font-semibold uppercase text-white shadow-sm md:flex">
          {(["pt", "en"] as const).map((code) => {
            const active = locale === code;
            return (
              <button
                key={code}
                type="button"
                onClick={() => toggleLocale(code)}
                aria-pressed={active}
                className={clsx(
                  "min-w-[38px] rounded-full px-2.5 py-1 transition duration-150 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white hover:-translate-y-0.5 active:scale-95",
                  active
                    ? "bg-white text-zinc-900 shadow"
                    : "bg-transparent text-white/80 hover:text-white",
                )}
              >
                {t(`nav.${code}`)}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <div className="flex items-center gap-1 rounded-full border border-white/20 bg-white/10 p-1 text-[11px] font-semibold uppercase text-white shadow-sm">
            {(["pt", "en"] as const).map((code) => {
              const active = locale === code;
              return (
                <button
                  key={`${code}-inline`}
                  type="button"
                  onClick={() => toggleLocale(code)}
                  aria-pressed={active}
                  className={clsx(
                    "min-w-[36px] rounded-full px-2.5 py-1 transition duration-150 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white hover:-translate-y-0.5 active:scale-95",
                    active
                      ? "bg-white text-zinc-900 shadow"
                      : "bg-transparent text-white/80 hover:text-white",
                  )}
                >
                  {t(`nav.${code}`)}
                </button>
              );
            })}
          </div>
        </div>

        {isMenuOpen ? (
          <div className="absolute inset-x-0 top-14 z-40 rounded-xl border border-white/15 bg-zinc-900/95 p-4 shadow-2xl backdrop-blur md:hidden">
            <div className="flex flex-col gap-2">
              {links.map((link) => (
                <Link
                  key={`${link.key}-mobile`}
                  href={link.href}
                  onClick={closeMenu}
                  className={clsx(
                    "flex items-center justify-between rounded-lg px-3 py-2 text-base font-semibold text-white transition hover:bg-white/10",
                    pathname === link.href &&
                      "bg-white text-zinc-900 hover:bg-white",
                  )}
                >
                  <span>{t(link.key)}</span>
                  <span className="text-xs uppercase text-white/60">↗</span>
                </Link>
              ))}
            </div>
            <div className="mt-3 flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 p-1 text-[11px] font-semibold uppercase text-white">
              {(["pt", "en"] as const).map((code) => {
                const active = locale === code;
                return (
                  <button
                    key={`${code}-mobile`}
                    type="button"
                    onClick={() => {
                      toggleLocale(code);
                      closeMenu();
                    }}
                    aria-pressed={active}
                    className={clsx(
                      "min-w-[44px] rounded-full px-3 py-1 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white",
                      active
                        ? "bg-white text-zinc-900 shadow"
                        : "bg-transparent text-white/80 hover:text-white",
                    )}
                  >
                    {t(`nav.${code}`)}
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}
      </div>
    </nav>
  );
}
