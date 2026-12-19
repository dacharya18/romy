import "server-only";

/** A small Stripe client for the Mac's checkout: two calls, so no SDK. Secrets are set only on Vercel:
 *  STRIPE_SECRET_KEY (test keys until launch) and STRIPE_MAC_PRICE_ID (the $29.99 price of the "Romy for
 *  Mac" product, tax code txcd_10202000, Downloadable Software, personal use). Managed Payments makes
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
  metadata: Record<string, string> | null;
  customer_details: { email: string | null } | null;
};

/** A hosted checkout for one Romy for Mac license. It comes back to /mac/thanks with the session's id. */
export function startMacCheckout(origin: string): Promise<CheckoutSession> {
  const price = process.env.STRIPE_MAC_PRICE_ID;
  if (!price) throw new Error("STRIPE_MAC_PRICE_ID is not set");
  return call<CheckoutSession>("/checkout/sessions", {
    method: "POST",
    form: {
      mode: "payment",
      "managed_payments[enabled]": "true",
      "line_items[0][price]": price,
      "line_items[0][quantity]": "1",
      "metadata[product]": "romy-mac",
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
