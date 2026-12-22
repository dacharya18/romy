"use client";

import { useSearchParams } from "next/navigation";

/** Shown on /mac when Stripe's checkout couldn't be started, so Buy never just does nothing, or when a private
 *  link's code has ended or been used up. */
const notes = new Map([
  ["unavailable", "Checkout isn't working right now. Please try again in a few minutes, or email romy@novarasolutions.app."],
  ["code", "That link has ended or has already been used. You can still download Romy and try it."],
]);

export default function CheckoutNotice() {
  const params = useSearchParams();
  const note = notes.get(params.get("checkout") ?? "");
  if (!note) return null;
  return (
    <p role="status" className="mx-auto mt-6 max-w-md rounded-2xl border border-amber-400/40 bg-amber-400/10 px-4 py-3 text-[15px] text-[#F4E3C3]">
      {note}
    </p>
  );
}
