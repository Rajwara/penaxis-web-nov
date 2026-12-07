import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import IndustryTemplate from "@/components/industry/IndustryTemplate";
import { industries, slugify } from "@/lib/data";
import { moreIndustries } from "@/lib/industriesMore";
import { translate } from "@/lib/i18n/server";

const ALL_INDUSTRIES = [...industries, ...moreIndustries];

// Arabic version of each single industry page (text translated on the
// server, see lib/i18n/ar/content/industryPages.ts).
export function generateStaticParams() {
  return ALL_INDUSTRIES.map((ind) => ({ slug: slugify(ind.title) }));
}

function pageMetadata({ params }: { params: { slug: string } }): Metadata {
  const industry = ALL_INDUSTRIES.find((ind) => slugify(ind.title) === params.slug);
  if (!industry) return { title: "القطاعات - Penaxis" };
  const slug = slugify(industry.title);
  return {
    title: `${translate("ar", industry.title)} - Penaxis`,
    description: translate("ar", industry.copy),
    alternates: {
      canonical: `/ar/industries/${slug}`,
      languages: { en: `/industries/${slug}`, ar: `/ar/industries/${slug}` },
    },
  };
}

export default function Page({ params }: { params: { slug: string } }) {
  const industry = ALL_INDUSTRIES.find((ind) => slugify(ind.title) === params.slug);
  if (!industry) notFound();

  return (
    <>
      <Navbar />
      <main>
        <IndustryTemplate industry={industry} lang="ar" />
      </main>
      <Footer />
    </>
  );
}

export function generateMetadata(props: Parameters<typeof pageMetadata>[0]): Metadata {
  return withSeo(pageMetadata(props));
}
