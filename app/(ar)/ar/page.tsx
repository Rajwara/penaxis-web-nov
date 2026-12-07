import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import HomeEn from "@/app/(en)/page";

// Arabic version: same page, rendered in the Arabic (RTL) layout.
export const metadata: Metadata = withSeo({
  title: "Penaxis | وكالة للذكاء الاصطناعي وتطوير البرمجيات والنمو",
  description: "تجمع Penaxis بين الذكاء الاصطناعي وتطوير البرمجيات والاستراتيجية الرقمية وخبرة المبيعات لمساعدة الشركات على العمل بذكاء أكبر والنمو بشكل أسرع.",
  alternates: { canonical: "/ar", languages: { en: "/", ar: "/ar" } },
});

export default function Page() {
  return <HomeEn />;
}
