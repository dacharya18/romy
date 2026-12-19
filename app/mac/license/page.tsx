import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta("Lost your Romy for Mac key?", "How to get your Romy for Mac license key or download again.", "/mac/license");

export default function LostKey() {
  return (
    <main className="mx-auto max-w-xl px-4 py-20 text-center">
      <h1 className="text-[2rem] font-extrabold tracking-[-0.025em] text-balance text-white sm:text-[2.7rem]">Lost your key or the download?</h1>
      <p className="mt-4 text-lg leading-relaxed text-[#BDB6AF]">
        Email{" "}
        <a href="mailto:romy@novarasolutions.app?subject=My%20Romy%20for%20Mac%20key" className="font-semibold text-peach underline underline-offset-2">
          romy@novarasolutions.app
        </a>{" "}
        from the address you paid with. We&apos;ll find your purchase and send the key and the download link again, usually within a day.
      </p>
      <p className="mt-4 text-[15px] leading-relaxed text-[#BDB6AF]">
        Romy keeps the key on your Mac once it&apos;s unlocked, so you only need it for a new Mac. Haven&apos;t bought it yet?{" "}
        <a href="/mac" className="font-semibold text-peach underline underline-offset-2">See Romy for Mac</a>.
      </p>
    </main>
  );
}
