import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import ServicesEn from "@/app/(en)/services/page";

// Arabic version: same page, rendered in the Arabic (RTL) layout.
export const metadata: Metadata = withSeo({
  title: "الخدمات - Penaxis",
  description: "منتجات أولية مدعومة بالذكاء الاصطناعي، والتحول الرقمي، والمبيعات والنمو بدوام جزئي، وحلول المواقع وأنظمة CRM والبرمجيات، يقدّمها فريق واحد.",
  alternates: { canonical: "/ar/services", languages: { en: "/services", ar: "/ar/services" } },
});

export default function Page() {
  return <ServicesEn />;
}
