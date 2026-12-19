"use client";

import { useSearchParams } from "next/navigation";

/** Shown on /mac when Stripe's checkout couldn't be started, so Buy never just does nothing. */
export default function CheckoutNotice() {
  const params = useSearchParams();
  if (params.get("checkout") !== "unavailable") return null;
  return (
    <p role="status" className="mx-auto mt-6 max-w-md rounded-2xl border border-amber-400/40 bg-amber-400/10 px-4 py-3 text-[15px] text-[#F4E3C3]">
      Checkout isn&apos;t working right now. Please try again in a few minutes, or email romy@novarasolutions.app.
    </p>
  );
}
