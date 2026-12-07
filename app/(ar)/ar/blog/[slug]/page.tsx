import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { getAllPosts, getAnyPost } from "@/lib/blog";
import { translate } from "@/lib/i18n/server";
import BlogArticle from "@/components/content/BlogArticle";

// Arabic version of each blog post (built-in posts are translated on the
// server). WordPress posts are English-only for now, so their Arabic address
// sends visitors to the English article.

type Props = { params: { slug: string } };

export const revalidate = 300;
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getAllPosts()).filter((p) => p.source === "local").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getAnyPost(params.slug);
  if (!p || p.source === "wordpress") return {};
  return {
    title: `${translate("ar", p.title)} - Penaxis`,
    description: translate("ar", p.excerpt),
    alternates: { canonical: `/ar/blog/${p.slug}`, languages: { en: `/blog/${p.slug}`, ar: `/ar/blog/${p.slug}` } },
  };
}

export default async function Page({ params }: Props) {
  const p = await getAnyPost(params.slug);
  if (!p) notFound();
  if (p.source === "wordpress") redirect(`/blog/${p.slug}`);
  return <BlogArticle slug={params.slug} lang="ar" />;
}
