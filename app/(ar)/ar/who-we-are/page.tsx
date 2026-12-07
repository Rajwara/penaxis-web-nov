import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import WhoWeAreEn from "@/app/(en)/who-we-are/page";

// Arabic version: same page, rendered in the Arabic (RTL) layout.
export const metadata: Metadata = withSeo({
  title: "من نحن - Penaxis",
  description: "تعرّف على Penaxis: فريق متعدد التخصصات يجمع الاستراتيجية والتصميم والتقنية والنمو، بمكاتب في باكستان والإمارات.",
  alternates: { canonical: "/ar/who-we-are", languages: { en: "/who-we-are", ar: "/ar/who-we-are" } },
});

export default function Page() {
  return <WhoWeAreEn />;
}
