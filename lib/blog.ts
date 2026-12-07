import { insights } from "@/lib/data";
import { getWordPressPosts, type WpPost } from "./wordpress";

/**
 * Blog data for /blog and /blog/[slug] (the content-pages blog design).
 * Posts are the existing Penaxis `insights` in lib/data.ts, so the two stay
 * in sync; the newest post is featured. Body blocks are "p" and "h3"
 * ("h3" renders as the article's section heading).
 */

export type Post = (typeof insights)[number];
export type Block = Post["body"][number];

export const AUTHOR = {
  name: "Penaxis Team",
  bio: "Practical notes from the Penaxis team on AI-powered MVPs, custom software, digital transformation and sales growth.",
  avatar: "/images/logo/penaxis-mark.png",
};

/** Newest first. */
export const POSTS: Post[] = [...insights].sort((a, b) => b.date.localeCompare(a.date));

export const FEATURED = POSTS[0];

/** Categories in order of first appearance (newest post first). */
export const CATEGORIES = Array.from(new Set(POSTS.map((p) => p.category)));

export const formatDate = (iso: string, lang: "en" | "ar" = "en") =>
  new Date(iso + "T00:00:00Z").toLocaleDateString(lang === "ar" ? "ar-u-nu-latn" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);

// ---- Built-in posts + WordPress posts --------------------------------------
// The blog shows both: the built-in posts above and any posts published in
// WordPress (lib/wordpress.ts). A WordPress post with the same slug as a
// built-in one replaces it, so posts can be moved into WordPress later.

export type LocalPost = Post & { source: "local"; lang: "en" };
export type BlogPost = LocalPost | WpPost;

const LOCAL: LocalPost[] = POSTS.map((p) => ({ ...p, source: "local" as const, lang: "en" as const }));

/** All posts, newest first. */
export async function getAllPosts(): Promise<BlogPost[]> {
  const wp = await getWordPressPosts();
  const wpSlugs = new Set(wp.map((p) => p.slug));
  return [...wp, ...LOCAL.filter((p) => !wpSlugs.has(p.slug))].sort((a, b) => b.date.localeCompare(a.date));
}

export async function getAnyPost(slug: string): Promise<BlogPost | undefined> {
  return (await getAllPosts()).find((p) => p.slug === slug);
}
