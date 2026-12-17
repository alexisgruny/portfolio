import type { Metadata } from "next";
import Link from "next/link";
import { Geist } from "next/font/google";
import { getDictionary, locales } from "@/i18n";
import { buttonPrimary } from "./ui";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "404 — Alexis Gruny",
  robots: { index: false },
};

// This page receives no locale, so it shows both languages.
export default function GlobalNotFound() {
  return (
    <html lang="fr" className={`${geistSans.variable} antialiased`}>
      <body>
        <main className="flex min-h-screen flex-col items-center justify-center gap-12 px-6 text-center">
          <h1 className="text-8xl font-bold tracking-tight text-zinc-900 sm:text-9xl">
            404
          </h1>
          <div className="flex flex-col gap-12 sm:flex-row sm:gap-20">
            {locales.map((lang) => {
              const t = getDictionary(lang).notFound;
              return (
                <div
                  key={lang}
                  lang={lang}
                  className="flex flex-col items-center gap-4"
                >
                  <p className="text-sm font-semibold uppercase tracking-widest text-accent">
                    {t.eyebrow}
                  </p>
                  <p className="max-w-xs leading-relaxed text-zinc-600">
                    {t.text}
                  </p>
                  <Link href={`/${lang}`} className={buttonPrimary}>
                    {t.back}
                  </Link>
                </div>
              );
            })}
          </div>
        </main>
      </body>
    </html>
  );
}
