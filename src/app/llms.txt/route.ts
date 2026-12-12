import { site } from "@/data/site";
import { coreServices, subServices } from "@/data/services";
import { locations } from "@/data/locations";
import { homeFaqs } from "@/data/faq";

export const dynamic = "force-static";

// Serves /llms.txt, a clean, cite-able summary for AI crawlers and answer
// engines. Built from site data so it never drifts out of sync.
export function GET() {
  const svcLines = [...coreServices, ...subServices]
    .map((s) => `- ${s.name}: ${site.url}/services/${s.slug}`)
    .join("\n");
  const cityLines = locations
    .map((l) => `- ${l.name}, GA: ${site.url}/service-area/${l.slug}`)
    .join("\n");
  const faqLines = homeFaqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n");

  const body = `# ${site.name}

> ${site.description} Licensed and insured, same-day availability, with upfront volume-based pricing and most items donated or recycled. Serving ${site.metro}. Phone: ${site.phone}.

${site.name} is a locally owned junk removal, dumpster rental, and light demolition company serving Metro Atlanta. Pricing is based on how much space items take up in the truck, quoted upfront with no hidden fees. Same-day and next-day service is available across the metro.

## Services
${svcLines}

## Service Area (Metro Atlanta)
${cityLines}

## Key Pages
- Home: ${site.url}
- All Services: ${site.url}/services
- Service Area: ${site.url}/service-area
- Get a Free Quote: ${site.url}/quote

## Frequently Asked Questions
${faqLines}

## Contact
- Phone: ${site.phone}
- Website: ${site.url}
`;

  return new Response(body, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
