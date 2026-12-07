import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import CareersPage from "@/components/careers/CareersPage";
import { translate } from "@/lib/i18n/server";

// Arabic version of /careers (text translated on the server and by t()).
export const metadata: Metadata = withSeo({
  title: `${translate("ar", "Careers")} - Penaxis`,
  description: translate("ar", "Open roles at Penaxis - join the team building AI-powered products, software, and growth systems for real clients."),
  alternates: { canonical: "/ar/careers", languages: { en: "/careers", ar: "/ar/careers" } },
});

export default function Page() {
  return <CareersPage lang="ar" />;
}
