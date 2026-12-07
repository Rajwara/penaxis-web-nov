import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import IndustriesEn from "@/app/(en)/industries/page";

// Arabic version: same page, rendered in the Arabic (RTL) layout.
export const metadata: Metadata = withSeo({
  title: "القطاعات - Penaxis",
  description: "حلول رقمية مصممة لقطاعات اللوجستيات والرعاية الصحية والتجزئة والضيافة والعقارات وغيرها.",
  alternates: { canonical: "/ar/industries", languages: { en: "/industries", ar: "/ar/industries" } },
});

export default function Page() {
  return <IndustriesEn />;
}
