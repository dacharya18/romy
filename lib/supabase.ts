import "server-only";

/** The Romy project on Supabase (Novara LLC, free plan), only ever from the server, with the secret key:
 *  SUPABASE_URL and SUPABASE_SECRET_KEY, set on Vercel. It keeps which Macs each Mac license is on
 *  (supabase/mac-licenses.sql). No SDK: three small calls. */
function config(): { url: string; key: string } {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("SUPABASE_URL or SUPABASE_SECRET_KEY is not set");
  return { url, key };
}

async function call(path: string, init: { method: string; body?: unknown; prefer?: string }): Promise<unknown> {
  const { url, key } = config();
  const response = await fetch(`${url}/rest/v1/${path}`, {
    method: init.method,
    headers: {
      apikey: key,
      "Content-Type": "application/json",
      ...(init.prefer ? { Prefer: init.prefer } : {}),
    },
    body: init.body === undefined ? undefined : JSON.stringify(init.body),
    cache: "no-store",
  });
  const text = await response.text();
  if (!response.ok) throw new Error(`Supabase ${init.method} ${path.split("?")[0]}: ${response.status} ${text.slice(0, 200)}`);
  return text ? JSON.parse(text) : null;
}

/** `revoked` is ticked by hand in Supabase for a key that's shared around or resold (owner, 19 Dec 2026). */
export type MacLicenseRow = { license_id: string; refunded: boolean; revoked: boolean; checked_at: string | null };

export async function getMacLicense(id: string): Promise<MacLicenseRow | null> {
  const rows = (await call(`mac_licenses?license_id=eq.${encodeURIComponent(id)}&select=license_id,refunded,revoked,checked_at`, {
    method: "GET",
  })) as MacLicenseRow[];
  return rows[0] ?? null;
}

/** What Stripe said about the payment, and when. */
export async function saveMacLicense(id: string, refunded: boolean): Promise<void> {
  await call("mac_licenses?on_conflict=license_id", {
    method: "POST",
    body: { license_id: id, refunded, checked_at: new Date().toISOString() },
    prefer: "resolution=merge-duplicates,return=minimal",
  });
}

/** Adds the Mac to the key if it has room (`activate_mac` in the SQL): "ok", "limit" or "refunded". */
export async function activateMac(id: string, mac: string, limit: number): Promise<"ok" | "limit" | "refunded"> {
  const answer = await call("rpc/activate_mac", { method: "POST", body: { p_license: id, p_mac: mac, p_limit: limit } });
  if (answer === "ok" || answer === "limit" || answer === "refunded") return answer;
  throw new Error(`activate_mac answered ${String(answer)}`);
}

export async function removeMac(id: string, mac: string): Promise<void> {
  await call(`mac_activations?license_id=eq.${encodeURIComponent(id)}&mac=eq.${encodeURIComponent(mac)}`, {
    method: "DELETE",
    prefer: "return=minimal",
  });
}

/** One small read, so the free project never counts as idle (Supabase pauses a free project after a week
 *  with no use). */
export async function touch(): Promise<void> {
  await call("mac_licenses?select=license_id&limit=1", { method: "GET" });
}

/** Someone who wants to hear when Romy is on Windows (supabase/windows-waitlist.sql). The same email counts once. */
export async function joinWindowsList(email: string): Promise<void> {
  await call("windows_waitlist?on_conflict=email", {
    method: "POST",
    body: { email },
    prefer: "resolution=ignore-duplicates,return=minimal",
  });
}
