import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { SeoIntro } from "@/components/SeoIntro";
import { Gallery } from "@/components/Gallery";
import { Videos } from "@/components/Videos";
import { Crew } from "@/components/Crew";
import { Audiences } from "@/components/Audiences";
import { Process } from "@/components/Process";
import { WhatWeHaul } from "@/components/WhatWeHaul";
import { WhyUs } from "@/components/WhyUs";
import { ServiceArea } from "@/components/ServiceArea";
import { HomeFaq } from "@/components/HomeFaq";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";
import { MobileBar } from "@/components/MobileBar";
import { site } from "@/data/site";
import { locations } from "@/data/locations";
import { coreServices } from "@/data/services";
import { homeFaqs } from "@/data/faq";

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${site.url}/#business`,
  name: site.name,
  description: site.description,
  url: site.url,
  telephone: site.phone,
  image: `${site.url}/crew-banner.jpg`,
  logo: `${site.url}/logo-black.png`,
  priceRange: "$$",
  slogan: site.tagline,
  areaServed: locations.map((l) => ({ "@type": "City", name: `${l.name}, GA` })),
  address: {
    "@type": "PostalAddress",
    addressRegion: "GA",
    addressCountry: "US",
  },
  makesOffer: coreServices.map((s) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: s.name },
  })),
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homeFaqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Header />
      <main>
        <Hero />
        <Services />
        <SeoIntro />
        <Crew />
        <Gallery />
        <Videos />
        <Audiences />
        <Process />
        <WhatWeHaul />
        <WhyUs />
        <ServiceArea />
        <HomeFaq />
        <CTA />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
