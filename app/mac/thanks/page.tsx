import type { Metadata } from "next";
import { Suspense } from "react";
import CopyKey from "@/components/CopyKey";
import { signLicense } from "@/lib/license";
import { getCheckout } from "@/lib/stripe";

export const metadata: Metadata = { title: "Thank you", robots: { index: false, follow: false } };

/** Where Stripe sends people after paying. The license is made from the checkout itself (same purchase, same
 *  key, every visit), so there's nothing to store: the page can be opened again to get the key back. */
async function licenseFor(sessionId: string | undefined): Promise<string | null> {
  if (!sessionId || !/^cs_(test|live)_[A-Za-z0-9]{10,200}$/.test(sessionId)) return null;
  const privateKey = process.env.LICENSE_PRIVATE_KEY;
  if (!privateKey) {
    console.error("mac thanks: LICENSE_PRIVATE_KEY is not set");
    return null;
  }
  try {
    const session = await getCheckout(sessionId);
    if (session.payment_status !== "paid" || session.metadata?.product !== "romy-mac") return null;
    const on = new Date(session.created * 1000).toISOString().slice(0, 10);
    return signLicense({ id: session.id, for: ["mac"], on }, privateKey.replace(/\\n/g, "\n"));
  } catch (error) {
    console.error("mac thanks", error);
    return null;
  }
}

type Props = { searchParams: Promise<{ session_id?: string }> };

export default function MacThanks({ searchParams }: Props) {
  return (
    <Suspense fallback={<main className="mx-auto max-w-xl px-4 py-20 text-center text-lg text-[#BDB6AF]">Checking your payment…</main>}>
      <Thanks searchParams={searchParams} />
    </Suspense>
  );
}

async function Thanks({ searchParams }: Props) {
  const { session_id } = await searchParams;
  const key = await licenseFor(session_id);

  if (!key) {
    return (
      <main className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="text-[2rem] font-extrabold tracking-[-0.025em] text-white">We couldn&apos;t find that payment</h1>
        <p className="mt-4 text-lg leading-relaxed text-[#BDB6AF]">
          If you&apos;ve just paid, give it a minute and reload this page. Still stuck? Email{" "}
          <a href="mailto:romy@novarasolutions.app" className="font-semibold text-peach underline underline-offset-2">romy@novarasolutions.app</a>{" "}
          from the address you paid with and we&apos;ll send your key.
        </p>
      </main>
    );
  }

  const unlock = `romyprompter://activate?key=${encodeURIComponent(key)}`;
  // Bought before it's downloaded (owner, 19 Dec 2026): download first, then one click unlocks it.
  return (
    <main className="mx-auto max-w-xl px-4 py-16 text-center">
      <h1 className="text-[2.2rem] font-extrabold tracking-[-0.025em] text-balance text-white sm:text-[2.7rem]">Romy for Mac is yours</h1>
      <p className="mt-4 text-lg leading-relaxed text-[#BDB6AF]">Thank you. Download it, then unlock it with one click.</p>
      <ol className="mt-10 space-y-8 text-left">
        <li>
          <h2 className="text-lg font-bold text-white">1. Download Romy and drag it to Applications</h2>
          <a
            href={`/mac/download?session_id=${encodeURIComponent(session_id ?? "")}`}
            className="mt-3 inline-flex min-h-12 items-center rounded-full bg-peach px-7 text-[17px] font-bold text-[#1A1310] hover:bg-[#F0B08C]"
          >
            Download Romy for Mac
          </a>
        </li>
        <li>
          <h2 className="text-lg font-bold text-white">2. Open Romy, then come back and unlock it</h2>
          <a
            href={unlock}
            className="mt-3 inline-flex min-h-12 items-center rounded-full border border-white/25 px-7 text-[17px] font-bold text-white hover:border-peach"
          >
            Unlock Romy
          </a>
          <p className="mt-2 text-[15px] leading-relaxed text-[#BDB6AF]">Or paste your key below into Romy.</p>
        </li>
      </ol>
      <h2 className="mt-12 text-xl font-extrabold text-white">Your license key</h2>
      <p className="mt-2 mb-4 text-[15px] leading-relaxed text-[#BDB6AF]">
        Save it in your password manager or notes. You&apos;ll need it to unlock Romy on a new Mac. Stripe emails your receipt, but not this key.
      </p>
      <CopyKey text={key} />
    </main>
  );
}
