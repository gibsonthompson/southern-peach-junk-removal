"use client";

import { useMemo, useState } from "react";
import { Icon } from "@/components/icons";
import { STATUSES, type Submission, type Status, type CallClick } from "@/lib/supabase";

const STATUS_LABEL: Record<Status, string> = {
  new: "New",
  contacted: "Contacted",
  quoted: "Quoted",
  won: "Won",
  lost: "Lost",
};

function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
function smsHref(phone: string) {
  return `sms:${phone.replace(/[^\d+]/g, "")}`;
}
function fmtDate(iso: string) {
  return new Date(iso).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}
function pageLabel(path: string) {
  if (path === "/") return "Homepage";
  const parts = path.split("/").filter(Boolean);
  const last = parts[parts.length - 1] || path;
  const name = last
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
  if (parts[0] === "service-area" && parts.length > 1) return `${name} Page`;
  if (parts[0] === "services" && parts.length > 1) return `${name} Page`;
  if (path === "/services") return "Services Page";
  if (path === "/service-area") return "Service Area Page";
  if (path === "/quote") return "Quote Page";
  return name;
}

function SubmissionCard({ sub }: { sub: Submission }) {
  const [status, setStatus] = useState<Status>(sub.status);
  const [saving, setSaving] = useState(false);

  async function updateStatus(next: Status) {
    if (next === status) return;
    const prev = status;
    setStatus(next);
    setSaving(true);
    try {
      const res = await fetch("/api/admin/status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: sub.id, status: next }),
      });
      if (!res.ok) throw new Error();
    } catch {
      setStatus(prev);
    } finally {
      setSaving(false);
    }
  }

  return (
    <article className={`sub-card status-${status}`}>
      <div className="sub-top">
        <div>
          <h3>{sub.name}</h3>
          <span className="sub-date">{fmtDate(sub.created_at)}</span>
        </div>
      </div>

      <div className="status-pills" role="group" aria-label="Lead status">
        {STATUSES.map((s) => (
          <button
            key={s}
            type="button"
            disabled={saving}
            className={`status-pill s-${s}${status === s ? " is-on" : ""}`}
            onClick={() => updateStatus(s)}
          >
            {STATUS_LABEL[s]}
          </button>
        ))}
      </div>

      <div className="sub-meta">
        <span>
          <Icon name="pin" /> {sub.city || "City n/a"}
        </span>
        <span>
          <Icon name="trash" /> {sub.service || "Service n/a"}
        </span>
      </div>

      {sub.details && <p className="sub-details">{sub.details}</p>}

      {sub.photo_urls.length > 0 && (
        <div className="sub-photos">
          {sub.photo_urls.map((url) => (
            // eslint-disable-next-line @next/next/no-img-element
            <a key={url} href={url} target="_blank" rel="noreferrer">
              <img src={url} alt="Submitted photo" />
            </a>
          ))}
        </div>
      )}

      <div className="sub-actions">
        <a className="btn btn-primary" href={telHref(sub.phone)}>
          <Icon name="phone" /> Call {sub.phone}
        </a>
        <a className="btn btn-ghost" href={smsHref(sub.phone)}>
          Text
        </a>
        {sub.email && (
          <a className="btn btn-ghost" href={`mailto:${sub.email}`}>
            Email
          </a>
        )}
      </div>
    </article>
  );
}

function tally(items: string[]) {
  const m = new Map<string, number>();
  items.forEach((k) => m.set(k, (m.get(k) || 0) + 1));
  return Array.from(m.entries()).sort((a, b) => b[1] - a[1]);
}

function CallsPanel({ calls, error }: { calls: CallClick[]; error: string }) {
  const [range, setRange] = useState<7 | 30 | 90>(30);
  const inRange = useMemo(() => {
    const cutoff = Date.now() - range * 86400000;
    return calls.filter((c) => new Date(c.created_at).getTime() >= cutoff);
  }, [calls, range]);
  const bySource = tally(inRange.map((c) => c.source));
  const byPage = tally(inRange.map((c) => pageLabel(c.page))).slice(0, 6);
  const byDevice = tally(inRange.map((c) => c.device || "Unknown"));

  return (
    <section className="calls-panel">
      <div className="calls-head">
        <h2>Phone Taps</h2>
        <div className="range-pills" role="group" aria-label="Time range">
          {([7, 30, 90] as const).map((r) => (
            <button key={r} type="button" className={range === r ? "is-on" : ""} onClick={() => setRange(r)}>
              {r} Days
            </button>
          ))}
        </div>
      </div>
      <p className="calls-note">
        Every time someone taps your phone number on the website. Most of these turn into a call.
      </p>

      {error ? (
        <p className="admin-empty">{error}</p>
      ) : inRange.length === 0 ? (
        <p className="calls-empty">
          No phone taps in the last {range} days yet. They show up here the moment someone taps the number.
        </p>
      ) : (
        <>
          <div className="calls-groups">
            <div className="calls-group g-source">
              <h3>Which Button</h3>
              <div className="tally">
                {bySource.map(([k, n]) => (
                  <span key={k}>
                    {k} <b>{n}</b>
                  </span>
                ))}
              </div>
            </div>
            <div className="calls-group g-page">
              <h3>Which Page</h3>
              <div className="tally">
                {byPage.map(([k, n]) => (
                  <span key={k}>
                    {k} <b>{n}</b>
                  </span>
                ))}
              </div>
            </div>
            <div className="calls-group g-device">
              <h3>Device</h3>
              <div className="tally">
                {byDevice.map(([k, n]) => (
                  <span key={k}>
                    {k} <b>{n}</b>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <h3 className="calls-list-title">Recent Taps</h3>
          <ul className="calls-list">
            {inRange.slice(0, 40).map((c) => (
              <li key={c.id}>
                <span className="cl-time">{fmtDate(c.created_at)}</span>
                <span className="cl-page">{pageLabel(c.page)}</span>
                <span className="cl-src">{c.source}</span>
                <span className="cl-where">
                  {c.device || ""}
                  {c.city ? ` · ${c.city}${c.region ? `, ${c.region}` : ""}` : ""}
                  {c.referrer ? ` · from ${c.referrer}` : ""}
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

export function AdminDashboard({
  submissions,
  calls,
  callsError,
}: {
  submissions: Submission[];
  calls: CallClick[];
  callsError: string;
}) {
  const counts = submissions.reduce<Record<string, number>>((acc, s) => {
    acc[s.status] = (acc[s.status] || 0) + 1;
    return acc;
  }, {});
  const now = Date.now();
  const since = (days: number) => calls.filter((c) => now - new Date(c.created_at).getTime() < days * 86400000).length;
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  const today = calls.filter((c) => new Date(c.created_at) >= startOfToday).length;

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    window.location.reload();
  }

  return (
    <div className="admin-wrap">
      <header className="admin-head">
        <div>
          <h1>Leads</h1>
          <p>Quote requests and phone taps from the website</p>
        </div>
        <button className="admin-logout" onClick={logout}>
          Log Out
        </button>
      </header>

      <div className="admin-stats">
        <div className="stat s-quotes">
          <span>Quote Requests</span>
          <b>{submissions.length}</b>
          <small>{counts.new ? `${counts.new} still new` : "All handled"}</small>
        </div>
        <div className="stat s-today">
          <span>Phone Taps Today</span>
          <b>{today}</b>
          <small>Since midnight</small>
        </div>
        <div className="stat s-week">
          <span>Phone Taps, 7 Days</span>
          <b>{since(7)}</b>
          <small>Last 7 days</small>
        </div>
        <div className="stat s-month">
          <span>Phone Taps, 30 Days</span>
          <b>{since(30)}</b>
          <small>Last 30 days</small>
        </div>
      </div>

      <div className="admin-cols">
        <section>
          <h2 className="admin-sub">Quote Requests</h2>
          {submissions.length === 0 ? (
            <p className="admin-empty">No requests yet. They will show up here the moment one comes in.</p>
          ) : (
            <div className="sub-grid">
              {submissions.map((sub) => (
                <SubmissionCard key={sub.id} sub={sub} />
              ))}
            </div>
          )}
        </section>
        <CallsPanel calls={calls} error={callsError} />
      </div>
    </div>
  );
}
