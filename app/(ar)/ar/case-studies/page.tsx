import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import CaseStudiesEn from "@/app/(en)/case-studies/page";

// Arabic version: same page, rendered in the Arabic (RTL) layout.
export const metadata: Metadata = withSeo({
  title: "دراسات الحالة: مشاريع الذكاء الاصطناعي والبرمجيات والتحول الرقمي - Penaxis",
  description:
    "اطّلع على مشاريع حقيقية من Penaxis: منتجات ذكاء اصطناعي ومنصات ويب وتطبيقات جوال وبرمجيات أعمال لعملاء في اللوجستيات والرعاية الصحية والتجارة الإلكترونية والتقنية المالية وغيرها.",
  alternates: { canonical: "/ar/case-studies", languages: { en: "/case-studies", ar: "/ar/case-studies" } },
});

export default function Page() {
  return <CaseStudiesEn />;
}
