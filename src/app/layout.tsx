import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Feedback from "@/components/Feedback";
import { SITE_URL } from "@/content/site";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap" });
const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Marcos Pires · Unity, AR e VR", template: "%s · Marcos Pires" },
  authors: [{ name: "Marcos Pires" }],
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#0e0f0c", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${bricolage.variable} ${instrument.variable} ${jetbrains.variable}`}>
      <body className="min-h-screen font-sans antialiased">
        {children}
        <Feedback />
      </body>
    </html>
  );
}
