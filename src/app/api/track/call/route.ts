import { NextResponse, type NextRequest } from "next/server";
import { getSupabaseAdmin, CALL_TABLE } from "@/lib/supabase";

export const dynamic = "force-dynamic";

const SOURCES = new Set([
  "Header",
  "Mobile Call Bar",
  "Homepage Hero",
  "Page Hero",
  "Quote Sidebar",
  "Bottom Call To Action",
  "Quote Page",
  "Footer",
  "Other",
]);
const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse|pingdom|monitor/i;

function deviceFrom(ua: string) {
  if (/iPad|Tablet/i.test(ua)) return "Tablet";
  if (/Mobi|Android|iPhone/i.test(ua)) return "Mobile";
  return "Desktop";
}

function clean(v: unknown, max: number) {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export async function POST(req: NextRequest) {
  const ua = req.headers.get("user-agent") || "";
  if (BOT.test(ua)) return new NextResponse(null, { status: 204 });

  let body: Record<string, unknown> = {};
  try {
    body = JSON.parse(await req.text());
  } catch {
    return new NextResponse(null, { status: 204 });
  }

  const page = clean(body.page, 200);
  if (!page.startsWith("/") || page.startsWith("/admin")) {
    return new NextResponse(null, { status: 204 });
  }
  const rawSource = clean(body.source, 60);
  const source = SOURCES.has(rawSource) ? rawSource : "Other";

  // Only keep where they came from (another site), never our own pages.
  let referrer: string | null = null;
  const ref = clean(body.referrer, 300);
  if (ref) {
    try {
      const host = new URL(ref).hostname.replace(/^www\./, "");
      const own = (req.headers.get("host") || "").replace(/^www\./, "");
      if (host && host !== own) referrer = host;
    } catch {
      referrer = null;
    }
  }

  // Approximate location from Vercel's edge headers (city level only).
  const cityHeader = req.headers.get("x-vercel-ip-city");
  const city = cityHeader ? decodeURIComponent(cityHeader).slice(0, 80) : null;
  const region = req.headers.get("x-vercel-ip-country-region")?.slice(0, 10) || null;

  try {
    await getSupabaseAdmin().from(CALL_TABLE).insert({
      page,
      source,
      device: deviceFrom(ua),
      city,
      region,
      referrer,
    });
  } catch {
    // Tracking must never get in the way of the phone call.
  }
  return new NextResponse(null, { status: 204 });
}
