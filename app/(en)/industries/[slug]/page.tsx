import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import IndustryTemplate from "@/components/industry/IndustryTemplate";
import { industries, slugify } from "@/lib/data";
import { moreIndustries } from "@/lib/industriesMore";

const ALL_INDUSTRIES = [...industries, ...moreIndustries];

// Single industry page: the 11-section industry template
// (components/industry/IndustryTemplate.tsx) + the global footer.

export function generateStaticParams() {
  return ALL_INDUSTRIES.map((ind) => ({ slug: slugify(ind.title) }));
}

function pageMetadata({ params }: { params: { slug: string } }): Metadata {
  const industry = ALL_INDUSTRIES.find((ind) => slugify(ind.title) === params.slug);
  if (!industry) return { title: "Industries - Penaxis" };
  return {
    title: `${industry.title} - Penaxis`,
    description: industry.copy,
    alternates: {
      canonical: `/industries/${slugify(industry.title)}`,
      languages: { en: `/industries/${slugify(industry.title)}`, ar: `/ar/industries/${slugify(industry.title)}` },
    },
  };
}

export default function IndustrySlugPage({ params }: { params: { slug: string } }) {
  const industry = ALL_INDUSTRIES.find((ind) => slugify(ind.title) === params.slug);
  if (!industry) notFound();

  return (
    <>
      <Navbar />
      <main>
        <IndustryTemplate industry={industry} />
      </main>
      {/* 11 Global footer */}
      <Footer />
    </>
  );
}

export function generateMetadata(props: Parameters<typeof pageMetadata>[0]): Metadata {
  return withSeo(pageMetadata(props));
}
