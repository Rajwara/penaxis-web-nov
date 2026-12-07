import type { MetadataRoute } from "next";
import { services, caseStudies, industries, careers, slugify } from "@/lib/data";
import { ENGAGEMENTS } from "@/lib/engagementForms";
import { SUB_SERVICES } from "@/lib/subServices";
import { getAllPosts, readableInArabic } from "@/lib/blog";
import { hasArabic } from "@/lib/i18n";

export const revalidate = 300;

const BASE_URL = "https://www.penaxis.com";

// /home-v3 (work in progress) and /testing are noindex via their own
// metadata), so they're intentionally left out of here too.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE_URL}/services`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/case-studies`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/careers`, changeFrequency: "weekly", priority: 0.6 },
    { url: `${BASE_URL}/contact-us`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${BASE_URL}/faqs`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/game-changers`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/industries`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/blog`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${BASE_URL}/who-we-are`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/policies/privacy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${BASE_URL}/policies/terms`, changeFrequency: "yearly", priority: 0.2 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = services.map((service) => ({
    url: `${BASE_URL}/services/${service.slug}`,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const subServiceRoutes: MetadataRoute.Sitemap = SUB_SERVICES.map((s) => ({
    url: `${BASE_URL}/services/${s.parent}/${s.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const caseStudyRoutes: MetadataRoute.Sitemap = caseStudies.map((study) => ({
    url: `${BASE_URL}/case-studies/${study.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  // Blog: English posts (WordPress + built-in); Arabic versions are added below.
  const enPosts = await getAllPosts("en");
  const arPosts = (await getAllPosts("ar")).filter(readableInArabic);
  const arSlugs = new Set(arPosts.map((p) => p.slug));
  const enSlugs = new Set(enPosts.map((p) => p.slug));
  const insightRoutes: MetadataRoute.Sitemap = enPosts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: post.source === "wordpress" ? post.date : undefined,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const industryRoutes: MetadataRoute.Sitemap = industries.map((ind) => ({
    url: `${BASE_URL}/industries/${slugify(ind.title)}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const jobRoutes: MetadataRoute.Sitemap = careers.map((job) => ({
    url: `${BASE_URL}/careers/${job.slug}`,
    changeFrequency: "weekly",
    priority: 0.5,
  }));

  const getStartedRoutes: MetadataRoute.Sitemap = Object.keys(ENGAGEMENTS).map((model) => ({
    url: `${BASE_URL}/get-started/${model}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const english = [...staticRoutes, ...serviceRoutes, ...subServiceRoutes, ...caseStudyRoutes, ...insightRoutes, ...industryRoutes, ...jobRoutes, ...getStartedRoutes];

  // Every page that has an Arabic version is listed in both languages, each
  // pointing at the other (hreflang), so Google pairs them.
  const out: MetadataRoute.Sitemap = [];
  for (const e of english) {
    const path = e.url.slice(BASE_URL.length) || "/";
    const isPost = path.startsWith("/blog/");
    const ar = isPost ? arSlugs.has(path.slice(6)) : hasArabic(path);
    if (!ar) {
      out.push(e);
      continue;
    }
    const arUrl = `${BASE_URL}${path === "/" ? "/ar" : "/ar" + path}`;
    const alternates = { languages: { en: e.url, ar: arUrl } };
    out.push({ ...e, alternates }, { ...e, url: arUrl, alternates });
  }
  // Arabic-only blog posts
  for (const p of arPosts) {
    if (!enSlugs.has(p.slug)) out.push({ url: `${BASE_URL}/ar/blog/${encodeURIComponent(p.slug)}`, changeFrequency: "monthly", priority: 0.6 });
  }
  return out;
}
