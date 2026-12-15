import type { Metadata } from "next";
import { Anton, Archivo } from "next/font/google";
import { site } from "@/data/site";
import "./globals.css";
import { CallTracker } from "@/components/CallTracker";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const archivo = Archivo({
  weight: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default:
      "Junk Removal in Metro Atlanta | Southern Peach Junk Removal & Dumpster Rental",
    template: "%s | Southern Peach Junk Removal",
  },
  description:
    "Junk removal, dumpster rentals, and light demolition across Metro Atlanta. Licensed and insured, same-day availability, upfront quotes. Call (470) 760-5249.",
  keywords: [
    "junk removal Atlanta",
    "junk removal Metro Atlanta",
    "dumpster rental Atlanta",
    "estate cleanout Atlanta",
    "furniture removal Atlanta",
    "appliance removal Atlanta",
    "construction debris removal Atlanta",
    "light demolition Atlanta",
    "same day junk removal Atlanta",
  ],
  openGraph: {
    title: "Junk Removal in Metro Atlanta | Southern Peach Junk Removal",
    description:
      "Junk removal, dumpster rentals, and light demolition across Metro Atlanta. Licensed, insured, same-day availability, upfront quotes.",
    url: site.url,
    siteName: site.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Junk Removal in Metro Atlanta | Southern Peach Junk Removal",
    description:
      "Junk removal, dumpster rentals, and light demolition across Metro Atlanta. Same-day, licensed, upfront quotes.",
  },
  robots: { index: true, follow: true },
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.url}/#org`,
  name: site.name,
  url: site.url,
  logo: `${site.url}/logo-black.png`,
  telephone: site.phone,
  slogan: site.tagline,
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: site.name,
  url: site.url,
  publisher: { "@id": `${site.url}/#org` },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${anton.variable} ${archivo.variable}`}>
      <head>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body>
        {children}
        <CallTracker />
      </body>
    </html>
  );
}
