import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllPosts, getAnyPost } from "@/lib/blog";
import BlogArticle from "@/components/content/BlogArticle";

// /blog/[slug]: built-in posts and WordPress posts (lib/blog.ts) in the shared
// DetailLayout design. New WordPress posts render on first visit; pages refresh
// every 5 minutes or instantly via /api/revalidate. Old /insights/[slug]
// addresses redirect here.

type Props = { params: { slug: string } };

export const revalidate = 300;
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getAllPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getAnyPost(params.slug);
  if (!p) return {};
  const languages = p.source === "wordpress" ? { en: `/blog/${p.slug}` } : { en: `/blog/${p.slug}`, ar: `/ar/blog/${p.slug}` };
  return {
    title: `${p.title} - Penaxis`,
    description: p.excerpt,
    alternates: { canonical: `/blog/${p.slug}`, languages },
    openGraph: { title: p.title, description: p.excerpt, images: [p.image] },
  };
}

export default async function BlogPostPage({ params }: Props) {
  if (!(await getAnyPost(params.slug))) notFound();
  return <BlogArticle slug={params.slug} />;
}
