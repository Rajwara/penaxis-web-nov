import sanitizeHtml from "sanitize-html";

/**
 * Headless WordPress: blog posts written in WordPress appear on /blog in the
 * site's own design. Set WORDPRESS_URL (e.g. https://cms.penaxis.com) in the
 * Vercel project's environment variables; without it the blog shows only the
 * built-in posts (lib/data.ts insights).
 *
 * Posts are read from WordPress's REST API (no plugin needed), cached for
 * REVALIDATE_SECONDS, and refreshed instantly when WordPress calls
 * /api/revalidate (see app/api/revalidate/route.ts).
 *
 * Language: posts are English unless they carry the tag "arabic". An Arabic
 * translation uses the English post's slug plus "-ar" (e.g. my-post-ar) and
 * appears at /ar/blog/my-post, paired with the English /blog/my-post.
 */

export const WP_TAG = "wp-posts";
export const REVALIDATE_SECONDS = 300;

export type WpPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string; // YYYY-MM-DD
  readTime: string;
  image: string;
  html: string; // sanitised post content
  lang: "en" | "ar";
  source: "wordpress";
};

type WpApiPost = {
  slug: string;
  date: string;
  title?: { rendered?: string };
  excerpt?: { rendered?: string };
  content?: { rendered?: string };
  _embedded?: {
    "wp:featuredmedia"?: { source_url?: string; media_details?: { sizes?: Record<string, { source_url?: string }> } }[];
    "wp:term"?: { taxonomy?: string; name?: string; slug?: string }[][];
  };
};

const FALLBACK_IMAGE = "/images/hero/blog-banner.webp";

const base = () => (process.env.WORDPRESS_URL || "").replace(/\/+$/, "");
export const wordpressEnabled = () => !!base();

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", hellip: "…", ndash: "–", mdash: "—", lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”" };
export function decodeEntities(s: string): string {
  return s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m);
}

const toText = (html = "") => decodeEntities(sanitizeHtml(html, { allowedTags: [], allowedAttributes: {} })).replace(/\s+/g, " ").trim();

// Only formatting the blog design can show: headings, paragraphs, lists,
// quotes, links, images, simple tables and embeds of YouTube/Vimeo.
export function cleanContent(html = ""): string {
  return sanitizeHtml(html, {
    allowedTags: ["h2", "h3", "h4", "p", "br", "strong", "b", "em", "i", "u", "s", "a", "ul", "ol", "li", "blockquote", "figure", "figcaption", "img", "hr", "code", "pre", "table", "thead", "tbody", "tr", "th", "td", "iframe"],
    allowedAttributes: { a: ["href", "target", "rel"], img: ["src", "alt", "width", "height", "loading"], iframe: ["src", "width", "height", "allow", "allowfullscreen", "title"], th: ["colspan", "rowspan"], td: ["colspan", "rowspan"] },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowedIframeHostnames: ["www.youtube.com", "www.youtube-nocookie.com", "player.vimeo.com"],
    transformTags: {
      h1: "h2", // one page title only
      a: (tag, attribs) => ({ tagName: "a", attribs: /^https?:/.test(attribs.href || "") ? { ...attribs, target: "_blank", rel: "noopener noreferrer" } : attribs }),
      img: (tag, attribs) => ({ tagName: "img", attribs: { ...attribs, loading: "lazy" } }),
    },
  });
}

const minutes = (text: string) => Math.max(1, Math.ceil(text.split(/\s+/).filter(Boolean).length / 200));
/** "5 min read" in English or Arabic (Arabic number agreement). */
export function readTimeLabel(n: number, lang: "en" | "ar" = "en"): string {
  if (lang === "en") return `${n} min read`;
  if (n === 1) return "دقيقة قراءة واحدة";
  if (n === 2) return "دقيقتان قراءة";
  return n <= 10 ? `${n} دقائق قراءة` : `${n} دقيقة قراءة`;
}

const ARABIC_TAGS = new Set(["arabic", "ar", "عربي", "العربية"]);
const safeDecode = (s: string) => { try { return decodeURIComponent(s); } catch { return s; } };

function mapPost(p: WpApiPost): WpPost {
  const media = p._embedded?.["wp:featuredmedia"]?.[0];
  // Full-size upload (WordPress already caps huge uploads at 2560px) so the
  // article banner stays sharp; "large" (1024px) is only a fallback.
  const sizes = media?.media_details?.sizes;
  const image = media?.source_url || sizes?.["2048x2048"]?.source_url || sizes?.["1536x1536"]?.source_url || sizes?.large?.source_url || FALLBACK_IMAGE;
  const terms = (p._embedded?.["wp:term"] ?? []).flat();
  const category = terms.find((t) => t?.taxonomy === "category" && t.name && t.name !== "Uncategorized")?.name;
  const lang = terms.some((t) => t?.taxonomy === "post_tag" && [t.name, t.slug].some((v) => v && ARABIC_TAGS.has(safeDecode(v).trim().toLowerCase())))
    ? ("ar" as const)
    : ("en" as const);
  const raw = safeDecode(p.slug);
  const slug = lang === "ar" ? raw.replace(/-ar$/i, "") : raw;
  const html = cleanContent(p.content?.rendered);
  const plain = toText(p.content?.rendered);
  const excerpt = toText(p.excerpt?.rendered) || plain.slice(0, 180);
  return {
    slug,
    title: toText(p.title?.rendered) || p.slug,
    excerpt,
    category: category ? decodeEntities(category) : lang === "ar" ? "رؤى ومقالات" : "Insights",
    date: (p.date || "").slice(0, 10),
    readTime: readTimeLabel(minutes(plain), lang),
    image,
    html,
    lang,
    source: "wordpress",
  };
}

/** Published WordPress posts, newest first. Empty when WordPress isn't set up or can't be reached. */
export async function getWordPressPosts(): Promise<WpPost[]> {
  if (!wordpressEnabled()) return [];
  const out: WpPost[] = [];
  try {
    for (let page = 1; page <= 5; page++) {
      const res = await fetch(`${base()}/wp-json/wp/v2/posts?status=publish&per_page=100&page=${page}&_embed=wp:featuredmedia,wp:term`, {
        next: { revalidate: REVALIDATE_SECONDS, tags: [WP_TAG] },
        headers: { Accept: "application/json" },
      });
      if (!res.ok) break;
      const list = (await res.json()) as WpApiPost[];
      out.push(...list.filter((p) => p?.slug).map(mapPost));
      const pages = Number(res.headers.get("x-wp-totalpages") || 1);
      if (page >= pages) break;
    }
  } catch (err) {
    console.error("[wordpress] could not load posts:", err);
  }
  return out;
}
