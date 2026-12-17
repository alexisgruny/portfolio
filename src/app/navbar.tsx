"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Dictionary, Locale } from "@/i18n";

export function Navbar({ lang, t }: { lang: Locale; t: Dictionary["nav"] }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const otherLang: Locale = lang === "fr" ? "en" : "fr";
  const items = [
    { href: "#projects", label: t.projects },
    { href: "#services", label: t.services },
    { href: "#about", label: t.about },
    { href: "#contact", label: t.contact },
  ];

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const langSwitch = (
    <Link
      href={`/${otherLang}`}
      // Not prefetched: most visitors never switch language.
      prefetch={false}
      hrefLang={otherLang}
      lang={otherLang}
      aria-label={`${otherLang.toUpperCase()} — ${t.switchLanguage}`}
      className="rounded-full border border-zinc-300 px-3 py-1.5 text-xs font-semibold uppercase text-zinc-700 transition-colors hover:border-zinc-900 hover:text-zinc-900"
    >
      {otherLang}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-white/90 backdrop-blur">
      <nav
        aria-label={t.label}
        className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6"
      >
        <a href="#top" className="font-bold tracking-tight text-zinc-900">
          Alexis Gruny
        </a>

        {/* Desktop */}
        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex gap-8 text-sm text-zinc-600">
            {items.map(({ href, label }) => (
              <li key={href}>
                <a href={href} className="transition-colors hover:text-zinc-900">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          {langSwitch}
        </div>

        {/* Mobile */}
        <div className="flex items-center gap-2 md:hidden">
          {langSwitch}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? t.closeMenu : t.openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full"
          >
            <span
              className={`block h-0.5 w-5 bg-zinc-900 transition-transform ${menuOpen ? "translate-y-1 rotate-45" : ""}`}
            />
            <span
              className={`block h-0.5 w-5 bg-zinc-900 transition-transform ${menuOpen ? "-translate-y-1 -rotate-45" : ""}`}
            />
          </button>
        </div>
      </nav>

      <ul
        id="mobile-menu"
        hidden={!menuOpen}
        className="border-t border-zinc-200 bg-white md:hidden"
      >
        {items.map(({ href, label }) => (
          <li key={href}>
            <a
              href={href}
              onClick={() => setMenuOpen(false)}
              className="block px-6 py-4 text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}
