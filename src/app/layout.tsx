import type { Metadata } from "next";
import "./globals.css";
import Providers from "./providers";
import TopNav from "@/app/ui/topnav";
import ContactLinks from "@/app/ui/contact-links";
import { DEFAULT_LOCALE } from "./lib/i18n";

export const metadata: Metadata = {
  metadataBase: new URL("https://badrng.net"),
  title: {
    default: "Marcos Pires · Portfolio",
    template: "%s · Marcos Pires",
  },
  description:
    "Portfolio de Marcos Pires: projetos em React, Next.js, TypeScript e soluções full-stack.",
  keywords: [
    "Marcos Pires",
    "portfolio",
    "React",
    "Next.js",
    "TypeScript",
    "full-stack",
    "desenvolvedor",
  ],
  openGraph: {
    title: "Marcos Pires · Portfolio",
    description:
      "Projetos e estudos em React, Next.js, TypeScript e soluções full-stack por Marcos Pires.",
    url: "https://badrng.net",
    siteName: "Marcos Pires · Portfolio",
    type: "website",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Marcos Pires · Portfolio",
    description:
      "Projetos e estudos em React, Next.js, TypeScript e soluções full-stack por Marcos Pires.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang={DEFAULT_LOCALE}>
      <body className="relative flex min-h-screen flex-col bg-zinc-50 font-sans text-zinc-900 dark:bg-black dark:text-zinc-100">
        <Providers initialLocale={DEFAULT_LOCALE}>
          <TopNav />
          <main className="flex grow flex-col pt-0 pb-0">
            <div className="w-full grow p-0 md:overflow-y-auto md:p-0">
              {children}
            </div>
          </main>
          <ContactLinks />
        </Providers>
      </body>
    </html>
  );
}
