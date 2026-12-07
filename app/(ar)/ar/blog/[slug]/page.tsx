import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { notFound, redirect } from "next/navigation";
import { getAllPosts, getAnyPost, isEnglishOnly } from "@/lib/blog";
import { translate } from "@/lib/i18n/server";
import BlogArticle from "@/components/content/BlogArticle";

// Arabic version of each blog post: Arabic WordPress posts (tag "arabic") and
// the built-in posts (translated on the server). English WordPress posts with
// no Arabic version send visitors to the English article.

type Props = { params: { slug: string } };

export const revalidate = 300;
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getAllPosts("ar")).filter((p) => !isEnglishOnly(p, "ar")).map((p) => ({ slug: p.slug }));
}

async function pageMetadata({ params }: Props): Promise<Metadata> {
  const p = await getAnyPost(params.slug, "ar");
  if (!p || isEnglishOnly(p, "ar")) return {};
  const title = translate("ar", p.title);
  const description = translate("ar", p.excerpt);
  const languages: Record<string, string> = { ar: `/ar/blog/${p.slug}` };
  if (await getAnyPost(params.slug, "en")) languages.en = `/blog/${p.slug}`;
  return {
    title: `${title} - Penaxis`,
    description,
    alternates: { canonical: `/ar/blog/${p.slug}`, languages },
    openGraph: { title, description, images: [p.image], locale: "ar_AE" },
  };
}

export default async function Page({ params }: Props) {
  const slug = decodeURIComponent(params.slug);
  const p = await getAnyPost(slug, "ar");
  if (!p) notFound();
  if (isEnglishOnly(p, "ar")) redirect(`/blog/${p.slug}`);
  return <BlogArticle slug={slug} lang="ar" />;
}

export async function generateMetadata(props: Parameters<typeof pageMetadata>[0]): Promise<Metadata> {
  return withSeo(await pageMetadata(props));
}
