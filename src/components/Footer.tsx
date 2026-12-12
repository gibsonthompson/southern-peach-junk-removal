import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";
import logoBlack from "../../public/logo-black.png";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-brand">
            <Image className="foot-logo" src={logoBlack} alt={site.name} sizes="92px" />
            <p>{site.description}</p>
          </div>
          <div className="foot-col">
            <h4>Services</h4>
            <Link href="/services/junk-removal">Junk Removal</Link>
            <Link href="/services/dumpster-rental">Dumpster Rental</Link>
            <Link href="/services/light-demolition">Light Demolition</Link>
            <Link href="/services/estate-cleanouts">Estate Cleanouts</Link>
            <Link href="/services/construction-debris-removal">Construction Debris</Link>
          </div>
          <div className="foot-col">
            <h4>Service Area</h4>
            <Link href="/service-area/atlanta">Atlanta</Link>
            <Link href="/service-area/alpharetta">Alpharetta</Link>
            <Link href="/service-area/roswell">Roswell</Link>
            <Link href="/service-area/marietta">Marietta</Link>
            <Link href="/service-area">All Areas</Link>
          </div>
          <div className="foot-col">
            <h4>Get A Quote</h4>
            <a className="foot-phone" href={site.phoneHref}>
              {site.phone}
            </a>
            <Link href="/quote">Request A Free Quote</Link>
            <Link href="/service-area">Check Your Area</Link>
          </div>
        </div>
        <div className="foot-bottom">
          <span className="tag">{site.tagline}</span>
          <span className="cr">
            &copy; {new Date().getFullYear()} {site.name}, {site.state}.
            <br />
            All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}