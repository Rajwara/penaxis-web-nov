import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import ContactEn from "@/app/(en)/contact-us/page";

// Arabic version: same page, rendered in the Arabic (RTL) layout.
export const metadata: Metadata = withSeo({
  title: "تواصل معنا - Penaxis",
  description: "تواصل مع Penaxis: مكتبنا الرئيسي في لاهور ومكتبنا في دبي. أخبرنا عن مشروعك وسنعود إليك خلال يوم عمل واحد.",
  alternates: { canonical: "/ar/contact-us", languages: { en: "/contact-us", ar: "/ar/contact-us" } },
});

export default function Page() {
  return <ContactEn />;
}
