import "server-only";

/** A small Stripe client for the Mac's checkout: two calls, so no SDK. Secrets are set only on Vercel:
 *  STRIPE_SECRET_KEY (test keys until launch) and STRIPE_MAC_PRICE_ID (the early $29.99 price of the "Romy for
 *  Mac" product), STRIPE_MAC_LATER_PRICE_ID (its $49.99 price, once the early licenses are gone; lib/macOffer.ts, tax code txcd_10202000, Downloadable Software, personal use). Managed Payments makes
 *  Stripe the seller of record, so it works out and files sales tax and VAT (owner, 19 Dec 2026). The price is
 *  tax-inclusive (the Stripe price's tax_behavior is "inclusive"): people pay $29.99 and the tax comes out of it
 *  (owner, 19 Dec 2026). Said only in the terms, never on a selling page. The live price must be set the same way. */
const api = "https://api.stripe.com/v1";
const version = "2025-03-31.basil";

function secret(): string {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY is not set");
  return key;
}

async function call<T>(path: string, init: { method: "GET" | "POST"; form?: Record<string, string> }): Promise<T> {
  const response = await fetch(`${api}${path}`, {
    method: init.method,
    headers: {
      Authorization: `Bearer ${secret()}`,
      "Stripe-Version": version,
      ...(init.form ? { "Content-Type": "application/x-www-form-urlencoded" } : {}),
    },
    body: init.form ? new URLSearchParams(init.form).toString() : undefined,
    cache: "no-store",
  });
  const body = await response.json();
  if (!response.ok) throw new Error(`Stripe ${path}: ${body?.error?.message ?? response.status}`);
  return body as T;
}

export type CheckoutSession = {
  id: string;
  url: string | null;
  payment_status: "paid" | "unpaid" | "no_payment_required";
  status: "open" | "complete" | "expired";
  created: number;
  amount_total: number | null;
  metadata: Record<string, string> | null;
  customer_details: { email: string | null } | null;
};

/** How many Romy for Mac licenses have been paid for: completed checkouts of the Mac product (every
 *  price), at most a few hundred pages a call. Used for the early price's count, so it's never made up. Stripe calls
 *  a free order "paid" too, so one that came to nothing (a private free link) isn't counted (owner, 22 Dec 2026). */
export async function paidMacLicenses(): Promise<number> {
  let count = 0;
  let after: string | undefined;
  for (let page = 0; page < 20; page++) {
    const list = await call<{ data: CheckoutSession[]; has_more: boolean }>(
      `/checkout/sessions?status=complete&limit=100${after ? `&starting_after=${after}` : ""}`,
      { method: "GET" },
    );
    count += list.data.filter((s) => s.metadata?.product === "romy-mac" && s.payment_status === "paid" && (s.amount_total ?? 0) > 0).length;
    if (!list.has_more || list.data.length === 0) break;
    after = list.data[list.data.length - 1].id;
  }
  return count;
}

/** The Stripe id of a promotion code that still works, or null for one that's unknown, ended or used up. Its uses
 *  and its end date are set in Stripe, which keeps to them. */
export async function promotionCode(code: string): Promise<string | null> {
  const list = await call<{ data: { id: string; active: boolean }[] }>(
    `/promotion_codes?active=true&limit=1&code=${encodeURIComponent(code)}`,
    { method: "GET" },
  );
  return list.data[0]?.active ? list.data[0].id : null;
}

/** A hosted checkout for one Romy for Mac license, with a promotion code taken off when it came from a private
 *  link. It comes back to /mac/thanks with the session's id. */
export function startMacCheckout(origin: string, price: string, promotion?: string): Promise<CheckoutSession> {
  return call<CheckoutSession>("/checkout/sessions", {
    method: "POST",
    form: {
      mode: "payment",
      "managed_payments[enabled]": "true",
      "line_items[0][price]": price,
      "line_items[0][quantity]": "1",
      "metadata[product]": "romy-mac",
      ...(promotion ? { "discounts[0][promotion_code]": promotion } : {}),
      // The 14-day refund shows in checkout through the Stripe product's description: Managed Payments refuses
      // custom_text ("You cannot use custom_text with Managed Payments", 19 Dec 2026).
      success_url: `${origin}/mac/thanks?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/mac`,
    },
  });
}

/** A checkout, to see whether it was paid. Ids only ever come from Stripe's own redirect. */
export function getCheckout(id: string): Promise<CheckoutSession> {
  return call<CheckoutSession>(`/checkout/sessions/${encodeURIComponent(id)}`, { method: "GET" });
}

type ExpandedCheckout = CheckoutSession & {
  payment_intent: { latest_charge: { refunded: boolean; amount_refunded: number; disputed: boolean } | null } | null;
};

/** Whether the purchase behind a Mac license was refunded or disputed, which switches the key off (owner,
 *  19 Dec 2026). A refund is always the whole price (the 14-day guarantee), so any refund counts. A key whose
 *  checkout Stripe can't find (one made by hand for a customer) is left alone: null. */
export async function macRefunded(id: string): Promise<boolean | null> {
  if (!/^cs_(test|live)_[A-Za-z0-9]{10,200}$/.test(id)) return null;
  try {
    const session = await call<ExpandedCheckout>(
      `/checkout/sessions/${encodeURIComponent(id)}?expand[]=payment_intent.latest_charge`,
      { method: "GET" },
    );
    const charge = session.payment_intent?.latest_charge;
    if (session.payment_status !== "paid" || !charge) return null;
    return charge.refunded || charge.amount_refunded > 0 || charge.disputed;
  } catch (error) {
    if (String(error).includes("No such checkout.session")) return null;
    throw error;
  }
}
