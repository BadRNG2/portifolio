"use client";

import { TranslationProvider } from "./lib/i18n-client";
import type { Locale } from "./lib/i18n";

export default function Providers({
  children,
  initialLocale,
}: {
  children: React.ReactNode;
  initialLocale?: Locale;
}) {
  return (
    <TranslationProvider initialLocale={initialLocale}>
      {children}
    </TranslationProvider>
  );
}
