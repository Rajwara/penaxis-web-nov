import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { caseStudies } from "@/lib/data";
import CaseStudyArticle from "@/components/case-study/CaseStudyArticle";

// Single case study in the supplied portfolio-single design (shared
// DetailLayout, also used by blog posts and industries). Order: title ->
// facts (industries, services, built with: as tags) -> hero in a browser
// mockup -> project overview + stats counter -> gallery -> what we built ->
// AI in this project -> tech stack -> impact -> prev/next.
// Content: lib/caseStudies.ts (case study repository, anonymised). Illustrative
// drafts carry a visible notice and are hidden automatically at launch.

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

function pageMetadata({ params }: { params: { slug: string } }): Metadata {
  const study = caseStudies.find((c) => c.slug === params.slug);
  if (!study) return { title: "Case Study - Penaxis" };
  return {
    title: `${study.title} - Penaxis`,
    description: study.blurb,
    alternates: { canonical: `/case-studies/${study.slug}`, languages: { en: `/case-studies/${study.slug}`, ar: `/ar/case-studies/${study.slug}` } },
  };
}

export default function CaseStudySlugPage({ params }: { params: { slug: string } }) {
  return <CaseStudyArticle slug={params.slug} />;
}

export function generateMetadata(props: Parameters<typeof pageMetadata>[0]): Metadata {
  return withSeo(pageMetadata(props));
}
