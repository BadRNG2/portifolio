import Link from "next/link";
import { home, t } from "@/content/site";
import type { Locale } from "@/content/projects";

export default function Header({ locale, alt }: { locale: Locale; alt: string }) {
  const h = home(locale);
  return (
    <header data-fid="Topo do site" className="sticky top-0 z-40 border-b border-line/70 bg-ink/80 backdrop-blur-md">
      <nav className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8" aria-label="Principal">
        <Link href={h} className="font-display text-lg font-bold tracking-tight">
          Marcos Pires<span className="text-lime">.</span>
        </Link>
        <ul className="flex items-center gap-5 text-sm text-dim sm:gap-7">
          <li><Link className="hover:text-bone" href={`${h}#projetos`}>{t(locale, "navWork")}</Link></li>
          <li className="hidden sm:block"><Link className="hover:text-bone" href={`${h}#sobre`}>{t(locale, "navAbout")}</Link></li>
          <li><Link className="hover:text-bone" href={`${h}#contato`}>{t(locale, "navContact")}</Link></li>
          <li>
            <Link href={alt} hrefLang={locale === "pt" ? "en" : "pt-BR"} aria-label={t(locale, "otherLangLabel")}
              className="rounded-full border border-line px-2.5 py-1 font-mono text-xs text-bone hover:border-lime hover:text-lime">
              {t(locale, "otherLang")}
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
