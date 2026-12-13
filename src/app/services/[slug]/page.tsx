import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getService, services } from "@/data/services";
import { locations } from "@/data/locations";
import { site } from "@/data/site";
import { ServicePageTemplate } from "@/components/ServicePageTemplate";
import { serviceContent } from "@/data/service-content";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const service = getService(params.slug);
  if (!service) return {};
  const url = `${site.url}/services/${service.slug}`;
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url,
      images: serviceContent[service.slug]
        ? [{ url: serviceContent[service.slug].photo.src, alt: serviceContent[service.slug].photo.alt }]
        : undefined,
    },
  };
}

export default function ServicePage({
  params,
}: {
  params: { slug: string };
}) {
  const service = getService(params.slug);
  const content = serviceContent[params.slug];
  if (!service || !content) notFound();

  const faqs = [...service.faqs, ...content.moreFaqs];
  const url = `${site.url}/services/${service.slug}`;
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.name,
      serviceType: service.name,
      description: content.answer,
      url,
      image: `${site.url}${content.photo.src}`,
      provider: {
        "@type": "LocalBusiness",
        "@id": `${site.url}/#business`,
        name: site.name,
        telephone: site.phone,
        url: site.url,
        image: `${site.url}/opengraph-image.jpg`,
        priceRange: "$$",
      },
      areaServed: locations.map((l) => ({ "@type": "City", name: `${l.name}, GA` })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [{ q: content.answerQ, a: content.answer }, ...faqs].map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        {
          "@type": "ListItem",
          position: 2,
          name: "Services",
          item: `${site.url}/services`,
        },
        { "@type": "ListItem", position: 3, name: service.name, item: url },
      ],
    },
  ];

  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <ServicePageTemplate service={service} content={content} />
    </>
  );
}
