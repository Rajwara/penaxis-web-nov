import type { MetadataRoute } from "next";
import { services, caseStudies, insights, industries, slugify } from "@/lib/data";
import { SUB_SERVICES } from "@/lib/subServices";
import { getWordPressPosts } from "@/lib/wordpress";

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

  const wpPosts = (await getWordPressPosts()).filter((p) => p.lang === "en");
  const wpSlugs = new Set(wpPosts.map((p) => p.slug));
  const insightRoutes: MetadataRoute.Sitemap = [
    ...wpPosts.map((post) => ({ url: `${BASE_URL}/blog/${post.slug}`, lastModified: post.date || undefined, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...insights.filter((post) => !wpSlugs.has(post.slug)).map((post) => ({
      url: `${BASE_URL}/blog/${post.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];

  const industryRoutes: MetadataRoute.Sitemap = industries.map((ind) => ({
    url: `${BASE_URL}/industries/${slugify(ind.title)}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes, ...subServiceRoutes, ...caseStudyRoutes, ...insightRoutes, ...industryRoutes];
}
