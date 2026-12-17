import type { Metadata } from "next";
import Link from "next/link";
import { Geist } from "next/font/google";
import { getDictionary, locales } from "@/i18n";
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
    <html lang="fr" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <main className="min-h-screen bg-[#0a0a0a] text-white flex flex-col items-center justify-center gap-10 px-6 text-center font-sans">
          <div
            aria-hidden="true"
            className="noise fixed inset-0 z-[2] pointer-events-none"
          />
          <h1 className="relative z-10 text-8xl sm:text-[10rem] font-bold leading-none text-white">
            404
          </h1>
          <div className="relative z-10 flex flex-col sm:flex-row gap-10 sm:gap-16">
            {locales.map((lang) => {
              const t = getDictionary(lang).notFound;
              return (
                <div key={lang} lang={lang} className="flex flex-col items-center gap-4">
                  <p className="text-rose-400 text-xs font-mono tracking-[0.25em] uppercase">
                    {t.eyebrow}
                  </p>
                  <p className="text-zinc-400 max-w-xs leading-relaxed">{t.text}</p>
                  <Link
                    href={`/${lang}`}
                    className="px-6 py-3 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-sm font-semibold transition-all duration-200 hover:shadow-[0_0_30px_rgba(244,63,94,0.5)] hover:-translate-y-0.5"
                  >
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
