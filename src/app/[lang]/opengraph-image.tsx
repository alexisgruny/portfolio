import { ImageResponse } from "next/og";
import { getDictionary, hasLocale, defaultLocale } from "@/i18n";

// Social preview image (1200×630), one per language: /fr/opengraph-image/og
// and /en/opengraph-image/og. Next adds the og:image / twitter:image tags.

const size = { width: 1200, height: 630 };

async function dictFor(params: Promise<{ lang: string }> | { lang: string }) {
  const { lang } = await params;
  return getDictionary(hasLocale(lang) ? lang : defaultLocale);
}

export async function generateImageMetadata({
  params,
}: {
  params: Promise<{ lang: string }> | { lang: string };
}) {
  const t = await dictFor(params);
  return [{ id: "og", alt: t.meta.ogAlt, size, contentType: "image/png" }];
}

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const t = await dictFor(params);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          background: "#ffffff",
          borderTop: "16px solid #4338ca",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "#4338ca",
            }}
          >
            {t.hero.role}
          </div>
          <div
            style={{
              marginTop: 24,
              fontSize: 96,
              fontWeight: 700,
              letterSpacing: -2,
              color: "#18181b",
            }}
          >
            Alexis Gruny
          </div>
          <div
            style={{
              marginTop: 24,
              fontSize: 40,
              lineHeight: 1.35,
              color: "#52525b",
              maxWidth: 980,
            }}
          >
            {t.hero.lead}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#71717a" }}>
          TypeScript · React · Next.js · Node.js · PostgreSQL
        </div>
      </div>
    ),
    size
  );
}
