import type { Metadata } from "next";
import Link from "next/link";
import { Headline } from "@/components/Marked";

// A wrong or old link lands here, in the site's own look, with one clear way back (unvibe check, 12 Dec 2026:
// it was Next's plain white page).
export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="hero-dots relative overflow-hidden">
      <div className="mx-auto flex max-w-3xl flex-col items-center px-4 pt-20 pb-24 text-center sm:pt-28 sm:pb-32">
        <h1 className="text-[2.6rem] leading-[1.08] font-extrabold tracking-[-0.035em] text-balance text-white sm:text-[3.6rem]">
          <Headline text="This page isn't here" word="isn't here" />
        </h1>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-pretty text-[#BDB6AF]">
          The link may be old or have a typo. Everything about Romy is on the home page.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex min-h-[3.25rem] items-center rounded-full bg-peach px-7 text-[17px] font-extrabold text-[#1A120D] transition-colors hover:bg-[#F0B593] active:bg-[#D9946F]"
        >
          Go to the home page
        </Link>
        <Link href="/support" className="mt-3 inline-flex min-h-11 items-center px-2 text-[15px] font-semibold text-[#BDB6AF] hover:text-white">
          Get help on the support page
        </Link>
      </div>
    </section>
  );
}
