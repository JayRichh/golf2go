import { createHmac, timingSafeEqual } from "node:crypto";

// A signed timestamp the booking page fetches when it loads and sends back with the form.
// It stops scripts that post straight to the API and forms sent faster than a person can fill them.
export const MIN_AGE_MS = 3_000;
export const MAX_AGE_MS = 24 * 60 * 60 * 1000;

const sign = (issued: string, secret: string) =>
  createHmac("sha256", secret).update(`booking-form:${issued}`).digest("hex");

export const issueFormToken = (secret: string, now = Date.now()) => `${now}.${sign(String(now), secret)}`;

/** Why a token is refused, or null when it is good. */
export function formTokenProblem(
  token: unknown,
  secret: string,
  now = Date.now()
): "missing" | "bad_signature" | "too_fast" | "expired" | null {
  if (typeof token !== "string" || !token.includes(".")) return "missing";
  const [issued, mac] = token.split(".");
  const expected = sign(issued, secret);
  const given = Buffer.from(mac);
  const wanted = Buffer.from(expected);
  if (given.length !== wanted.length || !timingSafeEqual(given, wanted)) {
    return "bad_signature";
  }
  const age = now - Number(issued);
  if (age < MIN_AGE_MS) return "too_fast";
  if (age > MAX_AGE_MS) return "expired";
  return null;
}
