import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import CareersPage from "@/components/careers/CareersPage";

export const metadata: Metadata = withSeo({
  title: "Careers - Penaxis",
  description: "Open roles at Penaxis - join the team building AI-powered products, software, and growth systems for real clients.",
  alternates: {
    canonical: "/careers",
    languages: { en: "/careers", ar: "/ar/careers" },
  },
});

export default function Page() {
  return <CareersPage />;
}
