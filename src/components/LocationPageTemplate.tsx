import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBar } from "@/components/MobileBar";
import { Services } from "@/components/Services";
import { Process } from "@/components/Process";
import { CTA } from "@/components/CTA";
import { Icon } from "@/components/icons";
import {
  PhotoHero,
  AnswerBlock,
  ArticleWithAside,
  FaqBlock,
  ServiceList,
} from "@/components/PageParts";
import { nearbyLocations, type Location } from "@/data/locations";
import type { LocationContent } from "@/data/location-content";
import type { Faq } from "@/data/services";
import type { Photo } from "@/data/service-content";
import { subServices } from "@/data/services";

export function locationAreas(location: Location) {
  return location.landmarks.filter((l) => l !== location.name);
}

export function locationFaqs(location: Location, content: LocationContent): Faq[] {
  const n = location.name;
  return [
    {
      q: `How much does junk removal cost in ${n}, GA?`,
      a: `Junk removal in ${n} is priced by how much space your items take in our truck, so a single item costs less than a full garage. Text us photos or call (470) 760-5249 and you get a firm, upfront price before we lift anything, with no extra fees for stairs or long carries.`,
    },
    {
      q: `Do you offer same-day junk removal in ${n}?`,
      a: `Yes. We run same-day and next-day junk removal throughout ${n} and ${location.county} County. Book in the morning and most jobs are hauled the same afternoon.`,
    },
    {
      q: `Can I rent a dumpster in ${n}?`,
      a: `Yes. We drop a dump trailer in your ${n} driveway, you fill it on your schedule, and we haul it away when you are done. It is easier on your driveway than a roll-off and there is no permit needed for private driveway placement.`,
    },
    {
      q: `Are you licensed and insured in ${n}?`,
      a: `Yes. Southern Peach is licensed and fully insured, so your ${n} home, driveway and property are covered on every job.`,
    },
    ...content.faqs,
  ];
}

export function LocationPageTemplate({
  location,
  content,
  photo,
}: {
  location: Location;
  content: LocationContent;
  photo: Photo;
}) {
  const nearby = nearbyLocations(location);
  const areas = locationAreas(location);
  const n = location.name;
  const subSlugs = subServices.map((s) => s.slug).slice(0, 10);

  return (
    <>
      <Header />
      <main>
        <PhotoHero
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Service Area", href: "/service-area" },
            { label: `${n}, GA` },
          ]}
          icon="pin"
          eyebrow={`${n}, ${location.county} County`}
          h1={`Junk Removal In ${n}, GA`}
          tagline={location.tagline}
          intro={[location.intro[0]]}
          photo={photo}
          badgeTop="Same-Day"
          badgeBottom={`Junk Removal In ${n}`}
        />

        <AnswerBlock
          q={`Do You Offer Junk Removal In ${n}, GA?`}
          a={`Yes. Southern Peach provides junk removal, dumpster rental and light demolition throughout ${n} and ${location.county} County, including ${areas.slice(0, 3).join(", ")} and ${areas[3] ?? "the surrounding neighborhoods"}. Same-day and next-day pickup is available, and every job is priced up front by how much space it takes in the truck.`}
          facts={[
            { icon: "pin", label: "County", value: `${location.county} County` },
            { icon: "truck", label: "Availability", value: "Same-day and next-day" },
            { icon: "tag", label: "Pricing", value: "Upfront, by truck space" },
            { icon: "recycle", label: "Disposal", value: "Donate and recycle first" },
          ]}
        />

        <Services city={n} />

        <ArticleWithAside>
          <div className="article-section">
            <h2>Junk Removal Jobs We Handle In {n}</h2>
            {content.jobs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            {location.intro[1] && <p>{location.intro[1]}</p>}
          </div>
          <div className="article-section">
            <h2>{n} Neighborhoods We Serve</h2>
            <p>
              Our crew works all over {n}. These are a few of the areas we are in most
              often, and if your street is not listed, we still cover it.
            </p>
            <div className="area-pills">
              {areas.map((a) => (
                <span key={a}>
                  <Icon name="pin" />
                  {a}
                </span>
              ))}
            </div>
          </div>
          <div className="article-section">
            <h2>How Our {n} Junk Removal Works</h2>
            <p>
              Send a few photos or call (470) 760-5249 and we send back an upfront
              price. On pickup day, our crew arrives in the window we set,
              carries everything out from wherever it sits, loads the truck and sweeps
              up. Usable items are donated, metal and electronics are recycled, and
              only what is left goes to the landfill.
            </p>
          </div>
        </ArticleWithAside>

        <section className="section svc-more-band">
          <div className="wrap">
            <div className="section-head">
              <span className="kicker">Specialty Jobs</span>
              <h2>More Services In {n}</h2>
            </div>
            <ServiceList slugs={subSlugs} cityName={n} />
          </div>
        </section>

        <Process />

        <FaqBlock kicker={`${n} Questions`} h2={`Junk Removal In ${n}: FAQ`} faqs={locationFaqs(location, content)} />

        <section className="section area-band">
          <div className="wrap">
            <div className="section-head">
              <span className="kicker">Nearby</span>
              <h2>We Also Serve Near {n}</h2>
            </div>
            <div className="nearby-grid">
              {nearby.map((c) => (
                <Link className="svc-card" href={`/service-area/${c.slug}`} key={c.slug}>
                  <Icon name="pin" className="ci" />
                  <h3>
                    Junk Removal In {c.name}
                    <small>{c.county} County</small>
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <CTA />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
