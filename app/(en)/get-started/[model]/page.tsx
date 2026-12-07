import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EngagementForm from "@/components/engagement/EngagementForm";
import { ENGAGEMENTS, ENGAGEMENT_META, isEngagementModel } from "@/lib/engagementForms";

// Standalone pages for the three engagement enquiry flows
// (/get-started/project, /hourly, /dedicated-team). Same form as the modal
// on /services; direct links and new tabs land here. The Arabic pages
// (/ar/get-started/[model]) render this page in the Arabic layout; the form
// translates itself (useT).

export function generateStaticParams() {
  return Object.keys(ENGAGEMENTS).map((model) => ({ model }));
}

function pageMetadata({ params }: { params: { model: string } }): Metadata {
  if (!isEngagementModel(params.model)) return { title: "Get started - Penaxis" };
  const m = ENGAGEMENT_META[params.model];
  return {
    title: `${m.title} - Penaxis`,
    description: m.description,
    alternates: { canonical: `/get-started/${params.model}`, languages: { en: `/get-started/${params.model}`, ar: `/ar/get-started/${params.model}` } },
  };
}

export default function GetStartedPage({ params }: { params: { model: string } }) {
  if (!isEngagementModel(params.model)) notFound();
  return (
    <>
      <Navbar />
      <main className="ef-page">
        <div className="ef-page-card">
          <EngagementForm model={params.model} variant="page" />
        </div>
      </main>
      <Footer />
    </>
  );
}

export function generateMetadata(props: Parameters<typeof pageMetadata>[0]): Metadata {
  return withSeo(pageMetadata(props));
}
