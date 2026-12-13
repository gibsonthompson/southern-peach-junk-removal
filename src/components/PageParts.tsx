import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Icon } from "@/components/icons";
import type { IconName } from "@/components/icons";
import { site } from "@/data/site";
import { locations } from "@/data/locations";
import { getService, type Faq } from "@/data/services";
import { serviceContent, type Photo } from "@/data/service-content";
import { LoopMedia } from "@/components/LoopMedia";

type Crumb = { label: string; href?: string };

/* ---------- photo hero used by service, location and index pages ---------- */
export function PhotoHero({
  crumbs,
  icon,
  eyebrow,
  h1,
  tagline,
  intro,
  photo,
  badgeTop,
  badgeBottom,
}: {
  crumbs: Crumb[];
  icon: IconName;
  eyebrow: string;
  h1: string;
  tagline: string;
  intro: string[];
  photo: Photo;
  badgeTop: string;
  badgeBottom: string;
}) {
  return (
    <section className="page-hero">
      <div className="wrap page-hero-grid">
        <div className="page-hero-copy">
          <Breadcrumb items={crumbs} />
          <span className="eyebrow">
            <Icon name={icon} style={{ width: 18, height: 18 }} />
            {eyebrow}
          </span>
          <h1>{h1}</h1>
          <p className="tagline">{tagline}</p>
          <div className="intro">
            {intro.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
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
        <div className="page-hero-photo">
          <LoopMedia src={photo.src} alt={photo.alt} clip={photo.clip} priority sizes="(max-width: 960px) 100vw, 520px" />
          <div className="page-hero-badge">
            <strong>{badgeTop}</strong>
            <span>{badgeBottom}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- direct answer block (AEO) with at-a-glance facts ---------- */
export function AnswerBlock({
  q,
  a,
  facts,
}: {
  q: string;
  a: string;
  facts: { icon: IconName; label: string; value: string }[];
}) {
  return (
    <section className="section answer-band">
      <div className="wrap answer-grid">
        <div className="answer-main">
          <span className="kicker">Quick Answer</span>
          <h2>{q}</h2>
          <p className="answer-text">{a}</p>
        </div>
        <dl className="facts">
          {facts.map((f) => (
            <div className="fact" key={f.label}>
              <Icon name={f.icon} />
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ---------- article body with sticky quote sidebar ---------- */
export function ArticleWithAside({ children }: { children: ReactNode }) {
  return (
    <section className="section article-band">
      <div className="wrap article-grid">
        <div className="article-body">{children}</div>
        <aside className="article-aside">
          <div className="quote-card">
            <span className="kicker">Free Quote</span>
            <h3>Get A Price In Minutes</h3>
            <p>Text a few photos or give us a call. You get a straight, upfront price before we lift anything.</p>
            <a className="btn btn-primary" href="/quote">
              Get A Free Quote
            </a>
            <a className="btn btn-ghost" href={site.phoneHref}>
              <Icon name="phone" /> {site.phone}
            </a>
            <ul className="quote-points">
              {site.trust.map((t) => (
                <li key={t}>
                  <Icon name="check" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}

export function PhotoPair({ photos }: { photos: [Photo, Photo] }) {
  return (
    <div className="photo-pair">
      {photos.map((p) => (
        <figure key={p.src}>
          <div className="photo-pair-img">
            <LoopMedia src={p.src} alt={p.alt} clip={p.clip} sizes="(max-width: 960px) 50vw, 340px" />
          </div>
        </figure>
      ))}
    </div>
  );
}

/* ---------- FAQ block ---------- */
export function FaqBlock({ kicker, h2, faqs }: { kicker: string; h2: string; faqs: Faq[] }) {
  return (
    <section className="section faq-band">
      <div className="wrap">
        <div className="section-head">
          <span className="kicker">{kicker}</span>
          <h2>{h2}</h2>
        </div>
        <div className={faqs.length % 2 === 0 ? "faq-list faq-list-2" : "faq-list"}>
          {faqs.map((f) => (
            <div className="faq" key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- related services with photos ---------- */
export function RelatedServices({ slugs, h2 }: { slugs: string[]; h2: string }) {
  const items = slugs
    .map((slug) => ({ svc: getService(slug), content: serviceContent[slug] }))
    .filter((x) => x.svc && x.content);
  return (
    <section className="section related-band">
      <div className="wrap">
        <div className="section-head">
          <span className="kicker">Related Services</span>
          <h2>{h2}</h2>
        </div>
        <div className="related-grid">
          {items.map(({ svc, content }) => (
            <Link className="related-card" href={`/services/${svc!.slug}`} key={svc!.slug}>
              <div className="related-photo">
                <LoopMedia src={content!.photo.src} alt={content!.photo.alt} clip={content!.photo.clip} sizes="(max-width: 960px) 100vw, 380px" />
              </div>
              <div className="related-body">
                <h3>{svc!.name}</h3>
                <p>{svc!.tagline}</p>
                <span className="lnk">
                  {svc!.name} Details <Icon name="arrow" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- every service-area city, for internal linking ---------- */
export function AreaLinks({ h2, intro }: { h2: string; intro: string }) {
  return (
    <section className="section area-links-band">
      <div className="wrap">
        <div className="section-head">
          <span className="kicker">Service Area</span>
          <h2>{h2}</h2>
          <p>{intro}</p>
        </div>
        <div className="area-links">
          {locations.map((l) => (
            <Link href={`/service-area/${l.slug}`} key={l.slug}>
              <Icon name="pin" />
              <span>
                {l.name}
                <small>{l.county} County</small>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- compact photo list of specialty services (even count) ---------- */
export function ServiceList({ slugs, cityName }: { slugs: string[]; cityName?: string }) {
  return (
    <div className="svc-list">
      {slugs.map((slug) => {
        const svc = getService(slug);
        const c = serviceContent[slug];
        if (!svc || !c) return null;
        return (
          <Link className="svc-list-item" href={`/services/${slug}`} key={slug}>
            <div className="svc-list-photo">
              <Image src={c.photo.src} alt={c.photo.alt} fill sizes="140px" />
            </div>
            <div className="svc-list-body">
              <h3>
                {svc.name}
                {cityName ? ` In ${cityName}` : ""}
              </h3>
              <p>{svc.tagline}</p>
            </div>
            <Icon name="arrow" className="svc-list-arrow" />
          </Link>
        );
      })}
    </div>
  );
}
