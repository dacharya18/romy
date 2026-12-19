/** A few calls a minute from one address, per route, so nobody can hammer a public endpoint. Kept in the
 *  function's memory: enough against a script, and it costs nothing. */
export function rateLimiter(perMinute: number) {
  const recent = new Map<string, number[]>();
  return function allowed(ip: string): boolean {
    const now = Date.now();
    const times = (recent.get(ip) ?? []).filter((t) => now - t < 60_000);
    if (times.length >= perMinute) return false;
    times.push(now);
    recent.set(ip, times);
    if (recent.size > 5000) recent.clear();
    return true;
  };
}

export function clientIP(headers: Headers): string {
  return headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
}
