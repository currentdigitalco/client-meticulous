import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { serviceDetails, getServiceBySlug } from "./service-data";
import { ServiceDetailPage } from "./service-detail-page";
import { buildOpenGraph } from "@/lib/og";
import { serviceAreas } from "@/lib/service-areas";

export function generateStaticParams() {
  return serviceDetails.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: buildOpenGraph({
      title: service.seoTitle,
      description: service.seoDescription,
      path: `/services/${service.slug}`,
    }),
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  // FAQPage schema is generated from the SAME `faqs` array the page renders as
  // visible <h2>/<p> pairs (service-detail-page.tsx), so no schema question can
  // exist without being on-page. Same pattern as service-areas/[city]/[service].
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  // Each town chip links to that town's page for this service (2026-12-15: the
  // chips were plain text, and Google had not indexed 151 of those pages).
  // Hardscaping stays unlinked: it is the target page of the hub-link test
  // (PR #45), and a second edit there would make the result unreadable.
  const towns = serviceAreas.map((a) => ({
    name: a.name,
    href: slug === "hardscaping" ? undefined : `/service-areas/${a.slug}/${slug}`,
  }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <ServiceDetailPage service={service} allServices={serviceDetails} towns={towns} />
    </>
  );
}
