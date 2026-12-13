import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocation, locations } from "@/data/locations";
import { site } from "@/data/site";
import { LocationPageTemplate, locationFaqs, locationAreas } from "@/components/LocationPageTemplate";
import { locationContent } from "@/data/location-content";
import type { Photo } from "@/data/service-content";

// Real job photos, rotated across cities. Location-tagged shots only on their own city.
const heroPool: Photo[] = [
  { src: "/work/svc-dumpster-rental.jpg", alt: "Southern Peach pickup truck towing a black dump trailer in a residential driveway", clip: "/clips/truck-trailer.mp4" },
  { src: "/work/deck-hauled.jpg", alt: "Backyard cleared after a deck demolition, with the loaded Southern Peach dump trailer behind it" },
  { src: "/work/svc-junk-removal.jpg", alt: "Mattress, boxes and household junk piled in a carport, ready for a Southern Peach pickup", clip: "/clips/junk-pile.mp4" },
  { src: "/work/job-cabinets-pile.jpg", alt: "Old kitchen cabinets and household junk staged for haul-off", clip: "/clips/cabinets-pile.mp4" },
  { src: "/work/deck-tearout.jpg", alt: "Southern Peach crew tearing out an old backyard deck" },
  { src: "/work/svc-light-demolition.jpg", alt: "Southern Peach crew member pulling up old flooring during an interior tear-out", clip: "/clips/floor-tearout.mp4" },
  { src: "/work/debris-pile.jpg", alt: "Pile of brick, lumber and construction debris before removal" },
  { src: "/work/deck-cleared.jpg", alt: "Backyard left clean and level after an old deck was removed" },
];
const cityPhotos: Record<string, Photo> = {
  cumming: { src: "/work/job-cumming-truck.jpg", alt: "Southern Peach truck with a loaded trailer at a home in Cumming, Georgia", clip: "/clips/truck-home.mp4" },
  atlanta: { src: "/work/job-excavator-loading.jpg", alt: "Excavator loading debris into a Southern Peach dump trailer on an Atlanta job site", clip: "/clips/excavator.mp4" },
};
function photoFor(slug: string, index: number): Photo {
  return cityPhotos[slug] ?? heroPool[index % heroPool.length];
}

export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const loc = getLocation(params.slug);
  if (!loc) return {};
  const url = `${site.url}/service-area/${loc.slug}`;
  const title = `Junk Removal in ${loc.name}, GA | Dumpster Rental & Demolition`;
  const description = `Junk removal, dumpster rentals, and light demolition in ${loc.name}, GA, from ${loc.landmarks[0]} to ${loc.landmarks[1]}. Same-day, licensed and insured. Call (470) 760-5249.`;
  const photo = photoFor(loc.slug, locations.indexOf(loc));
  return {
    title,
    description,
    alternates: { canonical: `/service-area/${loc.slug}` },
    openGraph: { title, description, url, images: [{ url: photo.src, alt: photo.alt }] },
  };
}

export default function LocationPage({
  params,
}: {
  params: { slug: string };
}) {
  const loc = getLocation(params.slug);
  const content = loc ? locationContent[loc.slug] : undefined;
  if (!loc || !content) notFound();
  const photo = photoFor(loc.slug, locations.indexOf(loc));
  const faqs = locationFaqs(loc, content);

  const url = `${site.url}/service-area/${loc.slug}`;
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": `${url}#business`,
      name: `${site.name} - ${loc.name}`,
      description: `Junk removal, dumpster rental, and light demolition in ${loc.name}, GA, serving ${locationAreas(loc).join(", ")}.`,
      telephone: site.phone,
      url,
      image: `${site.url}${photo.src}`,
      priceRange: "$$",
      parentOrganization: { "@id": `${site.url}/#org` },
      areaServed: [
        { "@type": "City", name: `${loc.name}, GA` },
        { "@type": "AdministrativeArea", name: `${loc.county} County, GA` },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `Services in ${loc.name}`,
        itemListElement: ["Junk Removal", "Dumpster Rental", "Light Demolition"].map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: `${s} in ${loc.name}, GA` },
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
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
          name: "Service Area",
          item: `${site.url}/service-area`,
        },
        { "@type": "ListItem", position: 3, name: loc.name, item: url },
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
      <LocationPageTemplate location={loc} content={content} photo={photo} />
    </>
  );
}
