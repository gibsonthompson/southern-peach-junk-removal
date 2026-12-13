import { LoopMedia } from "@/components/LoopMedia";
import Link from "next/link";
import { Icon } from "@/components/icons";
import type { IconName } from "@/components/icons";

type Card = {
  slug: string;
  name: string;
  icon: IconName;
  img: string;
  clip: string;
  alt: string;
  body: string;
  links: { slug: string; label: string }[];
};

const cards: Card[] = [
  {
    slug: "junk-removal",
    name: "Junk Removal",
    icon: "trash",
    img: "/work/svc-junk-removal.jpg",
    clip: "/clips/junk-pile.mp4",
    alt: "Pile of furniture, a mattress and household junk ready for removal in a Metro Atlanta carport",
    body: "Full-service junk removal for homes and businesses. We carry it out from wherever it sits, load it, haul it, and sweep up behind us. One item or a whole house, same day when you need it.",
    links: [
      { slug: "furniture-removal", label: "Furniture" },
      { slug: "appliance-removal", label: "Appliances" },
      { slug: "mattress-removal", label: "Mattresses" },
      { slug: "garage-cleanouts", label: "Garage Cleanouts" },
    ],
  },
  {
    slug: "dumpster-rental",
    name: "Dumpster Rental",
    icon: "trailer",
    img: "/work/svc-dumpster-rental.jpg",
    clip: "/clips/truck-trailer.mp4",
    alt: "Southern Peach dump trailer dropped off in a residential driveway for a dumpster rental",
    body: "Dump trailer rental for renovations, roofing, cleanouts, and big projects. We drop it in your driveway, you fill it at your own pace, and we haul it off when you are done. No permits and no dump runs.",
    links: [
      { slug: "construction-debris-removal", label: "Construction Debris" },
      { slug: "estate-cleanouts", label: "Estate Cleanouts" },
      { slug: "yard-storm-debris-removal", label: "Yard Debris" },
      { slug: "eviction-foreclosure-cleanouts", label: "Eviction Cleanouts" },
    ],
  },
  {
    slug: "light-demolition",
    name: "Light Demolition",
    icon: "demo",
    img: "/work/svc-light-demolition.jpg",
    clip: "/clips/floor-tearout.mp4",
    alt: "Southern Peach crew member pulling up old flooring during an interior tear-out",
    body: "Sheds, decks, fences, playsets, and hot tubs taken down, plus interior tear-outs like flooring, cabinets, and drywall. We do the demolition and haul every piece away in the same trip.",
    links: [
      { slug: "hot-tub-removal", label: "Hot Tub Removal" },
      { slug: "construction-debris-removal", label: "Tear-Out Debris" },
      { slug: "yard-storm-debris-removal", label: "Old Fencing" },
      { slug: "garage-cleanouts", label: "Garage Cleanouts" },
    ],
  },
];

export function Services({ city }: { city?: string } = {}) {
  const where = city ?? "Metro Atlanta";
  return (
    <section className="section svc-band" id="services">
      <div className="wrap">
        <div className="section-head">
          <span className="kicker">{city ? `Services In ${city}` : "What We Do"}</span>
          <h2>
            Junk Removal, Dumpster Rental And Light Demolition{city ? ` In ${city}` : ""}
          </h2>
          <p>
            One local crew for the whole job across {where}, from a single couch on
            the curb to a property cleared down to the studs.
          </p>
        </div>
        <div className="svc-grid">
          {cards.map((c) => (
            <article className="svc" key={c.slug}>
              <div className="svc-photo">
                <LoopMedia src={c.img} alt={c.alt} clip={c.clip} sizes="(max-width: 960px) 100vw, 380px" />
                <span className="svc-ico">
                  <Icon name={c.icon} />
                </span>
              </div>
              <div className="svc-body">
                <h3>
                  <Link href={`/services/${c.slug}`}>{c.name}</Link>
                </h3>
                <p>{c.body}</p>
                <div className="svc-pills">
                  {c.links.map((l) => (
                    <Link key={l.label} href={`/services/${l.slug}`}>
                      {l.label}
                    </Link>
                  ))}
                </div>
                <Link className="lnk" href={`/services/${c.slug}`}>
                  {c.name} Services <Icon name="arrow" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
