import { isAdmin } from "@/lib/admin-auth";
import { AdminLogin } from "@/components/AdminLogin";
import { AdminDashboard } from "@/components/AdminDashboard";
import { getSupabaseAdmin, QUOTE_TABLE, CALL_TABLE, type Submission, type CallClick } from "@/lib/supabase";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin", robots: { index: false, follow: false } };

export default async function AdminPage() {
  if (!isAdmin()) {
    return <AdminLogin />;
  }

  let submissions: Submission[] = [];
  let calls: CallClick[] = [];
  let callsError = "";
  let loadError = "";
  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from(QUOTE_TABLE)
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw error;
    submissions = (data as Submission[]) ?? [];

    // Phone taps from the last 90 days (separate so a problem here never hides the quotes)
    const since = new Date(Date.now() - 90 * 86400000).toISOString();
    const calls_ = await supabase
      .from(CALL_TABLE)
      .select("*")
      .gte("created_at", since)
      .order("created_at", { ascending: false })
      .limit(1000);
    if (calls_.error) callsError = "Could not load phone taps.";
    else calls = (calls_.data as CallClick[]) ?? [];
  } catch {
    loadError =
      "Could not load submissions. Check that Supabase env vars are set and the schema has been run.";
  }

  if (loadError) {
    return (
      <div className="admin-wrap">
        <p className="admin-empty">{loadError}</p>
      </div>
    );
  }

  return <AdminDashboard submissions={submissions} calls={calls} callsError={callsError} />;
}
