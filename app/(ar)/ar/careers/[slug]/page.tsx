import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
// Same type system as /home-v2 (Big Shoulders + Wix Madefor Display).
import "@fontsource-variable/big-shoulders/opsz.css";
import "@fontsource-variable/wix-madefor-display/index.css";
import { careers } from "@/lib/data";
import { translate } from "@/lib/i18n/server";
import JobDetail from "@/components/careers/JobDetail";

// Arabic version of each job page (text translated on the server).
export const dynamicParams = false;

export function generateStaticParams() {
  return careers.map((c) => ({ slug: c.slug }));
}

function pageMetadata({ params }: { params: { slug: string } }): Metadata {
  const role = careers.find((c) => c.slug === params.slug);
  if (!role) return {};
  return {
    title: `${translate("ar", role.title)} - ${translate("ar", "Careers")} - Penaxis`,
    description: translate("ar", role.summary),
    alternates: { canonical: `/ar/careers/${role.slug}`, languages: { en: `/careers/${role.slug}`, ar: `/ar/careers/${role.slug}` } },
  };
}

export default function Page({ params }: { params: { slug: string } }) {
  return <JobDetail slug={params.slug} lang="ar" />;
}

export function generateMetadata(props: Parameters<typeof pageMetadata>[0]): Metadata {
  return withSeo(pageMetadata(props));
}
