import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import ServiceDetail from "@/components/ServiceDetail";
import Footer from "@/components/Footer";
import { services } from "@/lib/data";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

function pageMetadata({ params }: { params: { slug: string } }): Metadata {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) return { title: "Service - Penaxis" };
  return {
    title: `${service.title} - Penaxis`,
    description: service.short,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
  };
}

export default function ServiceSlugPage({ params }: { params: { slug: string } }) {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) notFound();

  return (
    <>
      <Navbar />
      <main>
        <ServiceDetail slug={params.slug} />
      </main>
      <Footer />
    </>
  );
}

export function generateMetadata(props: Parameters<typeof pageMetadata>[0]): Metadata {
  return withSeo(pageMetadata(props));
}
