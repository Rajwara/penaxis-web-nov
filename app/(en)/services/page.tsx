import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import AboutHeroBanner from "@/components/AboutHeroBanner";
import HomeV2Services from "@/components/HomeV2Services";
import EngagementModels from "@/components/EngagementModels";
import IndustrySlider from "@/components/industry/IndustrySlider";
import HomeV2Cta from "@/components/HomeV2Cta";
import TechStackShowcase from "@/components/TechStackShowcase";
import Footer from "@/components/Footer";

export const metadata: Metadata = withSeo({
  title: "Services - Penaxis",
  description: "AI-powered MVPs, digital transformation, fractional sales and growth, and web/CRM software - everything Penaxis builds, in one place.",
  alternates: {
    canonical: "/services",
  },
});

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Same banner as /who-we-are, with services copy */}
        <AboutHeroBanner
          label="Our services"
          line1="Build, launch"
          line2="& grow"
          pill={false}
          text="AI-powered MVPs, digital transformation, fractional sales and growth, and web, CRM and software solutions, delivered by one team."
        />
        {/* Same services section as /home-v2 (the .hv2-page wrapper gives it
            the /home-v2 purple accent, type and spacing) */}
        <div className="hv2-page svc-page-list">
          <HomeV2Services />
        </div>
        {/* Industries slider (same design as the case-study slider on /industries) */}
        <IndustrySlider />
        <EngagementModels />
        {/* Tech stack (before the CTA) */}
        <TechStackShowcase />
        {/* "Let's work together" banner, same as the homepage (mega-menu
            "Start a project" links here: /services#lets-work-together) */}
        <div className="hv2-page">
          <HomeV2Cta source="Services page — Let's work together" />
        </div>
      </main>
      <Footer />
    </>
  );
}
