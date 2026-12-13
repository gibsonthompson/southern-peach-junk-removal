import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBar } from "@/components/MobileBar";
import { Services } from "@/components/Services";
import { CTA } from "@/components/CTA";
import { Icon } from "@/components/icons";
import { PhotoHero, AnswerBlock } from "@/components/PageParts";
import { locations, locationsByRegion } from "@/data/locations";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Service Area | Metro Atlanta Junk Removal & Dumpster Rental",
  description:
    "Southern Peach provides junk removal, dumpster rentals and light demolition in 20 Metro Atlanta cities across Fulton, DeKalb, Cobb, Gwinnett, Forsyth and Cherokee counties. Call (470) 760-5249.",
  alternates: { canonical: "/service-area" },
};

const counties = Array.from(new Set(locations.map((l) => l.county)));

export default function ServiceAreaIndex() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Southern Peach Junk Removal Service Areas",
    itemListElement: locations.map((l, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: `Junk Removal in ${l.name}, GA`,
      url: `${site.url}/service-area/${l.slug}`,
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
          crumbs={[{ label: "Home", href: "/" }, { label: "Service Area" }]}
          icon="pin"
          eyebrow="Metro Atlanta"
          h1="Junk Removal Service Areas In Metro Atlanta"
          tagline="Same-day and next-day service across the metro."
          intro={[
            `${site.shortName} covers junk removal, dumpster rentals and light demolition in ${locations.length} cities across Metro Atlanta. Pick your city below for local details, or call and we will confirm we cover your address.`,
          ]}
          photo={{
            src: "/work/svc-dumpster-rental.jpg",
            alt: "Southern Peach pickup truck towing a black dump trailer in a residential driveway",
          }}
          badgeTop={`${locations.length} Cities`}
          badgeBottom={`Across ${counties.length} Metro Atlanta Counties`}
        />

        <AnswerBlock
          q="What Areas Does Southern Peach Serve?"
          a={`Southern Peach serves ${locations.length} cities across Metro Atlanta in ${counties.slice(0, -1).join(", ")} and ${counties[counties.length - 1]} counties, from Cumming, Alpharetta and Buford in the north metro to Atlanta, Decatur, Marietta and Smyrna. Same-day and next-day junk removal is available everywhere we serve.`}
          facts={[
            { icon: "pin", label: "Cities", value: `${locations.length} and growing` },
            { icon: "house", label: "Counties", value: counties.join(", ") },
            { icon: "truck", label: "Availability", value: "Same-day and next-day" },
            { icon: "tag", label: "Pricing", value: "Same upfront pricing everywhere" },
          ]}
        />

        <section className="section area-band">
          <div className="wrap">
            <div className="section-head">
              <span className="kicker">Find Your City</span>
              <h2>Cities We Serve</h2>
            </div>
            <div className="area-grid">
              {Object.entries(locationsByRegion).map(([region, cities]) => (
                <div className="area-block" key={region}>
                  <h3>{region}</h3>
                  <div className="city-list">
                    {cities.map((c) => (
                      <Link href={`/service-area/${c.slug}`} key={c.slug}>
                        <Icon name="pin" />
                        {c.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Services />

        <CTA />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
