// Whose traffic counts. Usage numbers (the admin charts, the home page
// counter, the public feed of recent questions) should reflect visitors, so
// anything that isn't one is given the address INTERNAL_IP and never recorded:
// - the app running anywhere but production: a developer machine (which is
//   where the eval suite sends its questions) or a preview deployment
// - the owner's own browser, marked by a cookie the admin page sets
// The query service also drops loopback addresses, for older checkouts.
// Set RECORD_METRICS=1 to record from a non-production copy on purpose.

export const INTERNAL_IP = "internal";
export const OWNER_COOKIE = "ohdh_owner";

const LOOPBACK = new Set(["::1", "127.0.0.1", "::ffff:127.0.0.1", "localhost"]);

export const isInternalIP = (ip: string | undefined | null): boolean => !ip || ip === INTERNAL_IP || LOOPBACK.has(ip);

// The caller's address, for rate limiting and metrics.
export function clientIP(request: Request): string {
  if (process.env.VERCEL_ENV !== "production" && process.env.RECORD_METRICS !== "1") return INTERNAL_IP;
  const cookies = request.headers.get("cookie") ?? "";
  if (cookies.split(/;\s*/).includes(`${OWNER_COOKIE}=1`)) return INTERNAL_IP;
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
}
