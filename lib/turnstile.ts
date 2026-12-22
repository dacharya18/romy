import "server-only";

/** Cloudflare Turnstile, the free bot check on the site's one form (owner, 22 Dec 2026): asks Cloudflare whether
 *  the token the page got is real. Each token works once. TURNSTILE_SECRET_KEY is set on Vercel; without it nobody
 *  gets through, so a missing key can't let bots fill the list. */
export async function isHuman(token: string, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) throw new Error("TURNSTILE_SECRET_KEY is not set");
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ secret, response: token, ...(ip === "unknown" ? {} : { remoteip: ip }) }),
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  const answer = (await response.json()) as { success?: boolean; "error-codes"?: string[] };
  // A wrong secret is our mistake, not a bot: it's said as "down", and shows in the logs.
  if (answer["error-codes"]?.some((code) => code.endsWith("-input-secret"))) throw new Error("Turnstile refused our secret key");
  return answer.success === true;
}
