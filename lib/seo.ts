import type { Metadata } from "next";
import { englishPath, hasArabic } from "@/lib/i18n";

// Completes a page's metadata from its own title, description and canonical:
// Open Graph + Twitter (title, description, url, image) and the English/Arabic
// hreflang pair. Without this, pages that only set title/description inherit
// the layout's homepage Open Graph tags. Descriptions are trimmed for search
// results. Page-specific values (e.g. a blog post's image) always win.

const SITE = "https://www.penaxis.com";
const DEFAULT_IMAGE = { url: "/og-image.jpg", width: 1200, height: 630, alt: "Penaxis - Growth & Technology Partner" };
const MAX_DESC = 160;

export function trimDescription(s: string, max = MAX_DESC): string {
  const t = s.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return cut.slice(0, Math.max(cut.lastIndexOf(" "), max - 30)).replace(/[\s,.;:،-]+$/, "") + "…";
}

const text = (v: unknown): string | undefined =>
  typeof v === "string" ? v : v && typeof v === "object" ? ((v as { absolute?: string; default?: string }).absolute ?? (v as { default?: string }).default) : undefined;

export function withSeo(meta: Metadata): Metadata {
  if (!meta || Object.keys(meta).length === 0) return meta;
  const canonical = typeof meta.alternates?.canonical === "string" ? meta.alternates.canonical : undefined;
  if (!canonical) return meta;

  const path = canonical.startsWith("http") ? new URL(canonical).pathname : canonical;
  const isAr = path === "/ar" || path.startsWith("/ar/");
  const en = englishPath(path);
  const ar = en === "/" ? "/ar" : `/ar${en}`;
  const title = text(meta.title);
  const description = meta.description ? trimDescription(meta.description) : undefined;

  const given = meta.alternates?.languages as Record<string, string> | undefined;
  const languages: Record<string, string> = given ? { ...given } : isAr ? { en, ar } : hasArabic(en) ? { en, ar } : { en };
  if (languages.en && !languages["x-default"]) languages["x-default"] = languages.en;

  const og = (meta.openGraph ?? {}) as NonNullable<Metadata["openGraph"]> & Record<string, unknown>;
  const ogTitle = text(og.title) ?? title;
  const ogDesc = og.description ? trimDescription(og.description) : description;
  const images = og.images ?? [DEFAULT_IMAGE];

  return {
    ...meta,
    description,
    alternates: { ...meta.alternates, canonical: path, languages },
    openGraph: {
      type: "website",
      siteName: "Penaxis",
      locale: isAr ? "ar_AE" : "en_US",
      ...og,
      title: ogTitle,
      description: ogDesc,
      url: `${SITE}${path === "/" ? "" : path}`,
      images,
    },
    twitter: { card: "summary_large_image", title: ogTitle, description: ogDesc, images, ...meta.twitter },
  };
}
