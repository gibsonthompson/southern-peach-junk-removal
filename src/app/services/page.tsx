import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBar } from "@/components/MobileBar";
import { Services } from "@/components/Services";
import { Process } from "@/components/Process";
import { CTA } from "@/components/CTA";
import { PhotoHero, AnswerBlock, ServiceList, AreaLinks } from "@/components/PageParts";
import { subServices, services } from "@/data/services";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Junk Removal, Dumpster Rental & Demolition Services | Metro Atlanta",
  description:
    "Every Southern Peach service in one place: junk removal, dumpster rental, light demolition, furniture, appliance, mattress, estate, garage and construction debris removal across Metro Atlanta. Call (470) 760-5249.",
  alternates: { canonical: "/services" },
};

const answer =
  "Southern Peach Junk Removal offers three core services across Metro Atlanta: full-service junk removal, driveway dump trailer rental and light demolition. Under those, we handle furniture, appliance, mattress and e-waste removal, garage, estate and eviction cleanouts, construction debris, yard and storm debris, and hot tub removal.";

export default function ServicesIndex() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Southern Peach Junk Removal Services",
    itemListElement: services.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: s.name,
      url: `${site.url}/services/${s.slug}`,
    })),
  };
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Header />
      <main>
        <PhotoHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
          icon="trash"
          eyebrow="Our Services"
          h1="Junk Removal, Dumpster Rental And Demolition Services"
          tagline="Everything we haul, rent and tear down across Metro Atlanta."
          intro={[
            `${site.shortName} covers junk removal, dumpster rentals and light demolition across Metro Atlanta. Start with the three core services, then find the specialty job that matches yours below.`,
          ]}
          photo={{
            src: "/work/deck-hauled.jpg",
            alt: "Backyard cleared after a deck demolition, with the loaded Southern Peach dump trailer behind it",
          }}
          badgeTop="13 Services"
          badgeBottom="One Local Crew For All Of Them"
        />

        <AnswerBlock
          q="What Services Does Southern Peach Offer?"
          a={answer}
          facts={[
            { icon: "truck", label: "Availability", value: "Same-day and next-day" },
            { icon: "tag", label: "Pricing", value: "Upfront, by truck space" },
            { icon: "pin", label: "Service Area", value: "20+ Metro Atlanta cities" },
            { icon: "shield", label: "Coverage", value: "Licensed and insured" },
          ]}
        />

        <Services />

        <section className="section svc-more-band">
          <div className="wrap">
            <div className="section-head">
              <span className="kicker">Specialty Jobs</span>
              <h2>Specialty Junk Removal Services</h2>
              <p>The specific jobs we get asked for most, each with its own crew know-how.</p>
            </div>
            <ServiceList slugs={subServices.map((s) => s.slug)} />
          </div>
        </section>

        <Process />

        <AreaLinks
          h2="Where We Provide These Services"
          intro="Every service is available in each of these Metro Atlanta cities."
        />

        <CTA />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
