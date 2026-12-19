import { createPrivateKey, createPublicKey, sign, verify } from "node:crypto";

/** Which computers a license unlocks. The Mac now; Windows later, with the same checkout. */
export type Platform = "mac" | "windows";

export type License = { id: string; for: Platform[]; on: string };

/** Signs a license once Stripe says it's paid. The app checks it with the matching public key (in
 *  PrompterCore's DesktopLicense), offline. Format: "ROMY-" + base64url(JSON with sorted keys) + "." +
 *  base64url(Ed25519 signature of those JSON bytes). The private key is LICENSE_PRIVATE_KEY, a PEM, set
 *  only on Vercel. */
export function signLicense(license: License, privateKeyPem: string): string {
  const payload = Buffer.from(JSON.stringify({ for: license.for, id: license.id, on: license.on, v: 1 }));
  const signature = sign(null, payload, createPrivateKey(privateKeyPem));
  return `ROMY-${payload.toString("base64url")}.${signature.toString("base64url")}`;
}

/** Reads a license back, for the site's own checks. */
export function readLicense(text: string, publicKeyPem: string): License | null {
  const cleaned = text.replace(/[\s"'<>]/g, "");
  if (!cleaned.toUpperCase().startsWith("ROMY-")) return null;
  const parts = cleaned.slice(5).split(".");
  if (parts.length !== 2) return null;
  const payload = Buffer.from(parts[0], "base64url");
  const signature = Buffer.from(parts[1], "base64url");
  try {
    if (!verify(null, payload, createPublicKey(publicKeyPem), signature)) return null;
    const parsed = JSON.parse(payload.toString("utf8"));
    if (parsed.v !== 1 || typeof parsed.id !== "string" || !Array.isArray(parsed.for)) return null;
    return { id: parsed.id, for: parsed.for, on: parsed.on };
  } catch {
    return null;
  }
}

/** A Mac license sent by the app, checked with the public half of LICENSE_PRIVATE_KEY. */
export function readMacLicense(text: string): License | null {
  const privateKey = process.env.LICENSE_PRIVATE_KEY;
  if (!privateKey || typeof text !== "string" || text.length > 1000) return null;
  const publicKey = createPublicKey(createPrivateKey(privateKey.replace(/\\n/g, "\n")))
    .export({ type: "spki", format: "pem" })
    .toString();
  const license = readLicense(text, publicKey);
  return license && license.for.includes("mac") ? license : null;
}
