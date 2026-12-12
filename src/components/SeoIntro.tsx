import Image from "next/image";
import { Icon } from "@/components/icons";
import type { IconName } from "@/components/icons";

const reasons: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "pin",
    title: "Locally Owned",
    body: "A local crew that answers the phone and shows up, not a national chain call center.",
  },
  {
    icon: "shield",
    title: "Licensed & Insured",
    body: "Fully covered on every job, so your home and property are protected.",
  },
  {
    icon: "tag",
    title: "Upfront Pricing",
    body: "You know the price before we load anything. No surprise fees at the curb.",
  },
  {
    icon: "recycle",
    title: "Donate & Recycle",
    body: "We sort for donation and recycling before anything heads to the landfill.",
  },
];

export function SeoIntro() {
  return (
    <section className="section about-band" id="about">
      <div className="wrap about-grid">
        <div className="about-photo">
          <Image
            src="/work/crew-truck-atlanta.jpg"
            alt="Southern Peach Junk Removal truck and dump trailer on a job site in Atlanta, Georgia"
            fill
            sizes="(max-width: 960px) 100vw, 460px"
          />
          <div className="about-badge">
            <strong>Same-Day</strong>
            <span>Junk Removal Across Metro Atlanta</span>
          </div>
        </div>

        <div className="about-copy">
          <span className="kicker">Locally Owned In Metro Atlanta</span>
          <h2>Your Local Junk Removal Company In Atlanta, GA</h2>
          <p>
            Southern Peach Junk Removal is a locally owned junk removal and dumpster
            rental company serving Atlanta and the surrounding metro, from
            Alpharetta, Roswell, and Marietta to Decatur and Sandy Springs. A single
            mattress, a full garage cleanout, a storage unit, or an entire estate,
            our crew does all the lifting, loading, and cleanup.
          </p>
          <p>
            Every job is priced by how much room it takes in the truck. You get that
            price up front, before we lift anything, and it stays the same from the
            first photo to the last load. Most of what we haul is donated or recycled
            instead of going straight to the landfill.
          </p>
          <div className="about-reasons">
            {reasons.map((r) => (
              <div className="about-reason" key={r.title}>
                <span className="about-ico">
                  <Icon name={r.icon} />
                </span>
                <div>
                  <h3>{r.title}</h3>
                  <p>{r.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
