import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { notFound, redirect } from "next/navigation";
import { getAllPosts, getAnyPost, readableInArabic } from "@/lib/blog";
import BlogArticle from "@/components/content/BlogArticle";

// /blog/[slug]: built-in posts and WordPress posts (lib/blog.ts) in the shared
// DetailLayout design. New WordPress posts render on first visit; pages refresh
// every 5 minutes or instantly via /api/revalidate. Old /insights/[slug]
// addresses redirect here. A post that exists only in Arabic redirects to it.

type Props = { params: { slug: string } };

export const revalidate = 300;
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getAllPosts("en")).map((p) => ({ slug: p.slug }));
}

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const p = await getAnyPost(params.slug, "en");
  if (!p) return {};
  const ar = await getAnyPost(params.slug, "ar");
  const languages: Record<string, string> = { en: `/blog/${p.slug}` };
  if (ar && readableInArabic(ar)) languages.ar = `/ar/blog/${p.slug}`;
  return {
    title: `${p.title} - Penaxis`,
    description: p.excerpt,
    alternates: { canonical: `/blog/${p.slug}`, languages },
    openGraph: { title: p.title, description: p.excerpt, images: [p.image] },
  };
}

export default async function BlogPostPage({ params }: Props) {
  if (!(await getAnyPost(params.slug, "en"))) {
    const ar = await getAnyPost(decodeURIComponent(params.slug), "ar");
    if (ar && readableInArabic(ar)) redirect(`/ar/blog/${encodeURIComponent(ar.slug)}`);
    notFound();
  }
  return <BlogArticle slug={params.slug} />;
}

export async function generateMetadata(props: Parameters<typeof pageMetadata>[0]): Promise<Metadata> {
  return withSeo(await pageMetadata(props));
}
