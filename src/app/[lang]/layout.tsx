import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Geist } from "next/font/google";
import { defaultLocale, getDictionary, hasLocale, locales } from "@/i18n";
import type { Locale } from "@/i18n";
import { SITE } from "@/site";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const OG_LOCALES: Record<Locale, string> = { fr: "fr_FR", en: "en_US" };

// Both languages are generated at build time.
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = getDictionary(lang);

  return {
    // Relative URLs below (canonical, alternates, OG image) resolve against this.
    metadataBase: new URL(SITE.url),
    title: meta.title,
    description: meta.description,
    authors: [{ name: SITE.name, url: SITE.url }],
    alternates: {
      canonical: `/${lang}`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `/${l}`])),
        "x-default": `/${defaultLocale}`,
      },
    },
    openGraph: {
      type: "website",
      url: `/${lang}`,
      siteName: SITE.name,
      title: meta.title,
      description: meta.description,
      locale: OG_LOCALES[lang],
      alternateLocale: locales.filter((l) => l !== lang).map((l) => OG_LOCALES[l]),
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html
      lang={lang}
      className={`${geistSans.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
