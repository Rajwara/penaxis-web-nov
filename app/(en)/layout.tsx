import type { Metadata } from "next";
import "../globals.css";
import { allowIndexing } from "@/lib/indexing.mjs";
// import CuboidLoader from "@/components/CuboidLoader"; // temporarily disabled per client request
// import CookieConsent from "@/components/CookieConsent"; // temporarily disabled per client request
import ScrollToTop from "@/components/ScrollToTop";
import QuickQuote from "@/components/QuickQuote";
import StoreLocator from "@/components/StoreLocator";
import Chatbot from "@/components/chatbot/Chatbot";
import { chatbotData } from "@/components/chatbot/data";
import SiteLoader, { loaderInitScript } from "@/components/SiteLoader";
import { LocaleProvider } from "@/components/i18n/LocaleProvider";

export const metadata: Metadata = {
  title: "Penaxis | AI, Software Development & Growth Agency",
  description:
    "Penaxis combines AI, software development, digital strategy, and sales expertise to help businesses operate smarter and grow faster.",
  metadataBase: new URL("https://www.penaxis.com"),
  // noindex site-wide until ALLOW_INDEXING=true (see lib/indexing.mjs).
  robots: allowIndexing
    ? { index: true, follow: true }
    : { index: false, follow: false, googleBot: { index: false, follow: false } },
  alternates: {
    canonical: "/",
    languages: { en: "/", ar: "/ar" },
  },
  openGraph: {
    title: "Penaxis | AI, Software Development & Growth Agency",
    description:
      "From websites and CRMs to MVPs and sales pipelines, we help businesses scale smarter.",
    url: "https://www.penaxis.com",
    siteName: "Penaxis",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Penaxis - Growth & Technology Partner",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Penaxis | AI, Software Development & Growth Agency",
    description:
      "From websites and CRMs to MVPs and sales pipelines, we help businesses scale smarter.",
    images: ["/og-image.jpg"],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Penaxis",
  url: "https://www.penaxis.com",
  logo: "https://www.penaxis.com/icon.png",
  description: "Penaxis combines AI, software development, digital strategy, and sales expertise to help businesses operate smarter and grow faster.",
  email: "support@penaxis.com",
  contactPoint: { "@type": "ContactPoint", contactType: "sales", email: "support@penaxis.com", url: "https://www.penaxis.com/contact-us", availableLanguage: ["English", "Arabic"] },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-paper text-ink antialiased">
        <script dangerouslySetInnerHTML={{ __html: loaderInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {/* CuboidLoader temporarily disabled per client request — re-enable by uncommenting */}
        {/* <CuboidLoader /> */}
        <LocaleProvider lang="en">
          <SiteLoader />
          {children}
          <ScrollToTop />
          <QuickQuote />
          <StoreLocator />
          <Chatbot data={chatbotData()} />
        </LocaleProvider>
        {/* CookieConsent temporarily disabled per client request — re-enable by uncommenting this and the import above */}
        {/* <CookieConsent /> */}
      </body>
    </html>
  );
}
