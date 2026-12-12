import Image from "next/image";
import { site } from "@/data/site";
import { Icon } from "@/components/icons";
import crewLeft from "@/assets/crew-left.png";
import crewRight from "@/assets/crew-right.png";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <span className="hero-eyebrow">
            <span className="dot" />
            Serving Metro Atlanta
          </span>
          <h1 className="hero-h1">
            <span className="display chrome hero-h1-big">Your Junk, Gone Today.</span>
            <span className="hero-h1-kw">
              Metro Atlanta Junk Removal, Dumpster Rental &amp; Light Demolition
            </span>
          </h1>
          <p className="sub">
            Point at what has to go and we load it, haul it, and clean up. Same-day
            service across the metro, <b>upfront pricing</b>, and most of it recycled
            or donated.
          </p>
          <div className="hero-cta">
            <a className="btn btn-primary" href="/quote">
              Get A Free Quote
            </a>
            <a className="btn btn-ghost" href={site.phoneHref}>
              <Icon name="phone" /> {site.phone}
            </a>
          </div>
          <div className="trust">
            {site.trust.map((t) => (
              <span className="t" key={t}>
                <Icon name="check" />
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="hero-crew">
        <Image
          src={crewLeft}
          alt="Southern Peach Junk Removal crew member giving a thumbs up"
          className="crew crew-l"
          priority
          sizes="(max-width: 1099px) 54vw, 34vw"
        />
        <Image
          src={crewRight}
          alt="Southern Peach Junk Removal crew member smiling with two thumbs up"
          className="crew crew-r"
          priority
          sizes="(max-width: 1099px) 54vw, 34vw"
        />
      </div>
    </section>
  );
}
