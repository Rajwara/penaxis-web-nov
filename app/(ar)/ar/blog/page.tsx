import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import BlogIndex from "@/components/content/BlogIndex";

// Arabic version of /blog.
export const metadata: Metadata = withSeo({
  title: "المدونة - Penaxis",
  description: "أفكار ودروس ونصائح عملية من فريق Penaxis حول بناء البرمجيات ومنتجات الذكاء الاصطناعي.",
  alternates: { canonical: "/ar/blog", languages: { en: "/blog", ar: "/ar/blog" } },
});

// New WordPress posts appear within 5 minutes (or instantly via /api/revalidate).
export const revalidate = 300;

export default function Page() {
  return <BlogIndex lang="ar" />;
}
