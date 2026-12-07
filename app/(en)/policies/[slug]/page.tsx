import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { POLICIES, getPolicy } from "@/lib/policies";
import PolicyArticle from "@/components/content/PolicyArticle";

// /policies/privacy and /policies/terms: the site's main legal pages (body in
// components/content/PolicyArticle, shared with /ar/policies/[slug]); the old
// /privacy-policy and /terms-conditions addresses redirect here.

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return POLICIES.map((p) => ({ slug: p.slug }));
}

function pageMetadata({ params }: Props): Metadata {
  const p = getPolicy(params.slug);
  if (!p) return {};
  return {
    title: `${p.title} - Penaxis`,
    description: p.intro,
    alternates: { canonical: `/policies/${p.slug}`, languages: { en: `/policies/${p.slug}`, ar: `/ar/policies/${p.slug}` } },
  };
}

export default function PolicyPage({ params }: Props) {
  return <PolicyArticle slug={params.slug} />;
}

export function generateMetadata(props: Parameters<typeof pageMetadata>[0]): Metadata {
  return withSeo(pageMetadata(props));
}
