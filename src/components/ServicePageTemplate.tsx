import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBar } from "@/components/MobileBar";
import { Process } from "@/components/Process";
import { CTA } from "@/components/CTA";
import { Icon } from "@/components/icons";
import {
  PhotoHero,
  AnswerBlock,
  ArticleWithAside,
  PhotoPair,
  FaqBlock,
  RelatedServices,
  AreaLinks,
} from "@/components/PageParts";
import type { Service } from "@/data/services";
import type { ServiceContent } from "@/data/service-content";

export function ServicePageTemplate({
  service,
  content,
}: {
  service: Service;
  content: ServiceContent;
}) {
  const faqs = [...service.faqs, ...content.moreFaqs];
  return (
    <>
      <Header />
      <main>
        <PhotoHero
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: service.name },
          ]}
          icon={service.icon}
          eyebrow={service.name}
          h1={service.h1}
          tagline={service.tagline}
          intro={service.intro}
          photo={content.photo}
          badgeTop="Same-Day"
          badgeBottom={`${service.name} Across Metro Atlanta`}
        />

        <AnswerBlock
          q={content.answerQ}
          a={content.answer}
          facts={[
            { icon: "truck", label: "Availability", value: "Same-day and next-day" },
            { icon: "tag", label: "Pricing", value: "Upfront, by truck space" },
            { icon: "pin", label: "Service Area", value: "20+ Metro Atlanta cities" },
            { icon: "recycle", label: "Disposal", value: "Donate and recycle first" },
          ]}
        />

        <section className="section included-band">
          <div className="wrap">
            <div className="section-head">
              <span className="kicker">{"What's Included"}</span>
              <h2>What Our {service.name} Service Covers</h2>
            </div>
            <div className="included-grid">
              {service.included.map((item) => (
                <div className="inc" key={item}>
                  <Icon name="check" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ArticleWithAside>
          {content.sections.map((sec, i) => (
            <div className="article-section" key={sec.h2}>
              <h2>{sec.h2}</h2>
              {sec.body.map((p, j) => (
                <p key={j}>{p}</p>
              ))}
              {i === 0 && <PhotoPair photos={content.photos} />}
            </div>
          ))}
        </ArticleWithAside>

        <Process />

        <FaqBlock kicker="Questions" h2={`${service.name} FAQ`} faqs={faqs} />

        <RelatedServices slugs={content.related} h2="Other Jobs We Handle" />

        <AreaLinks
          h2={`${service.name} Near You`}
          intro={`We provide ${service.name.toLowerCase()} in every city below, with same-day and next-day availability.`}
        />

        <CTA />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
