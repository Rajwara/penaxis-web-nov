import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
// Same type system as /home-v2 (Big Shoulders + Wix Madefor Display).
import "@fontsource-variable/big-shoulders/opsz.css";
import "@fontsource-variable/wix-madefor-display/index.css";
import { careers } from "@/lib/data";
import JobDetail from "@/components/careers/JobDetail";

// Single job page (components/careers/JobDetail; Arabic: /ar/careers/[slug]).

export const dynamicParams = false;

export function generateStaticParams() {
  return careers.map((c) => ({ slug: c.slug }));
}

function pageMetadata({ params }: { params: { slug: string } }): Metadata {
  const role = careers.find((c) => c.slug === params.slug);
  if (!role) return {};
  return {
    title: `${role.title} - Careers - Penaxis`,
    description: role.summary,
    alternates: { canonical: `/careers/${role.slug}`, languages: { en: `/careers/${role.slug}`, ar: `/ar/careers/${role.slug}` } },
  };
}

export default function JobPage({ params }: { params: { slug: string } }) {
  return <JobDetail slug={params.slug} />;
}

export function generateMetadata(props: Parameters<typeof pageMetadata>[0]): Metadata {
  return withSeo(pageMetadata(props));
}
