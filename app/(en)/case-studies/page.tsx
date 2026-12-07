import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import PageHeroBanner from "@/components/PageHeroBanner";
import CaseStudyV2Grid from "@/components/CaseStudyV2Grid";
import HomeV2Cta from "@/components/HomeV2Cta";
import GeoCoverage from "@/components/GeoCoverage";
import Footer from "@/components/Footer";
import { caseStudies } from "@/lib/data";

export const metadata: Metadata = withSeo({
  title: "Case Studies: AI, Software & Digital Projects - Penaxis",
  description:
    "Explore real Penaxis projects: AI products, web platforms, mobile apps and business software delivered for clients in logistics, healthcare, e-commerce, fintech and more. Browse by industry, service or technology.",
  alternates: {
    canonical: "/case-studies",
  },
});

// Structured data: the case studies listed on this page.
const listJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Penaxis case studies",
  url: "https://www.penaxis.com/case-studies",
  mainEntity: {
    "@type": "ItemList",
    itemListElement: caseStudies.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: s.title,
      url: `https://www.penaxis.com/case-studies/${s.slug}`,
    })),
  },
};

export default function CaseStudiesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listJsonLd).replace(/</g, "\\u003c") }} />
      <Navbar />
      <main>
        <PageHeroBanner
          lines={[{ text: "Real work" }, { text: "that drives", indent: true }, { text: "results" }]}
          text="Websites, platforms, CRMs and AI products we've delivered for clients across 10+ industries."
          cta={{ label: "Start a project", href: "/contact-us" }}
          bg="/images/hero/case-studies-bg.webp"
          person="/images/hero/case-studies-person.webp"
        />
        <CaseStudyV2Grid />
        <GeoCoverage title="Projects around the world." />
        {/* "Let's work together" banner, same as the homepage (mega-menu
            "Talk to us" links here: /case-studies#lets-work-together) */}
        <div className="hv2-page">
          <HomeV2Cta source="Case studies page — Let's work together" />
        </div>
      </main>
      <Footer />
    </>
  );
}
