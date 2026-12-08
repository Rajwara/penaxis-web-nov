import type { Metadata } from "next";
import "../../globals.css";
import "../../rtl.css";
import { allowIndexing } from "@/lib/indexing.mjs";
import ScrollToTop from "@/components/ScrollToTop";
import QuickQuote from "@/components/QuickQuote";
import StoreLocator from "@/components/StoreLocator";
import Chatbot from "@/components/chatbot/Chatbot";
import { chatbotData } from "@/components/chatbot/data";
import SiteLoader, { loaderInitScript } from "@/components/SiteLoader";
import { LocaleProvider } from "@/components/i18n/LocaleProvider";
import { AR } from "@/lib/i18n/server";

// Root layout for the Arabic site (/ar/...): same components as the English
// site, rendered right-to-left with Arabic text (see lib/i18n).
export const metadata: Metadata = {
  title: "Penaxis | وكالة للذكاء الاصطناعي وتطوير البرمجيات والنمو",
  description:
    "تجمع Penaxis بين الذكاء الاصطناعي وتطوير البرمجيات والاستراتيجية الرقمية وخبرة المبيعات لمساعدة الشركات على العمل بذكاء أكبر والنمو بشكل أسرع.",
  metadataBase: new URL("https://www.penaxis.com"),
  robots: allowIndexing
    ? { index: true, follow: true }
    : { index: false, follow: false, googleBot: { index: false, follow: false } },
  alternates: {
    canonical: "/ar",
    languages: { en: "/", ar: "/ar" },
  },
  openGraph: {
    title: "Penaxis | وكالة للذكاء الاصطناعي وتطوير البرمجيات والنمو",
    description: "من المواقع الإلكترونية وأنظمة CRM إلى المنتجات الأولية وخطوط المبيعات، نساعد الشركات على التوسع بذكاء.",
    url: "https://www.penaxis.com/ar",
    siteName: "Penaxis",
    locale: "ar_AE",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Penaxis" }],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Penaxis",
  url: "https://www.penaxis.com/ar",
  logo: "https://www.penaxis.com/icon.png",
  description: "تجمع Penaxis بين الذكاء الاصطناعي وتطوير البرمجيات والاستراتيجية الرقمية وخبرة المبيعات لمساعدة الشركات على العمل بذكاء أكبر والنمو بشكل أسرع.",
  email: "support@penaxis.com",
  contactPoint: { "@type": "ContactPoint", contactType: "sales", email: "support@penaxis.com", url: "https://www.penaxis.com/ar/contact-us", availableLanguage: ["English", "Arabic"] },
};

export default function ArabicRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="bg-paper text-ink antialiased">
        <script dangerouslySetInnerHTML={{ __html: loaderInitScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
        <LocaleProvider lang="ar" dict={AR}>
          <SiteLoader />
          {children}
          <ScrollToTop />
          <QuickQuote />
          <StoreLocator />
          <Chatbot data={chatbotData("ar")} />
        </LocaleProvider>
      </body>
    </html>
  );
}
