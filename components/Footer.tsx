import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 bg-black text-[#A9A29B]">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-10 text-[15px] sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Novara LLC. All rights reserved.</p>
        {/* Each link is a full 44px tap target on a phone (unvibe check, 12 Dec 2026). */}
        <div className="flex flex-wrap gap-x-5 font-semibold">
          <Link href="/#pricing" className="inline-flex min-h-11 items-center hover:text-white">Pricing</Link>
          <Link href="/support" className="inline-flex min-h-11 items-center hover:text-white">Support</Link>
          <Link href="/privacy" className="inline-flex min-h-11 items-center hover:text-white">Privacy Policy</Link>
          <Link href="/terms" className="inline-flex min-h-11 items-center hover:text-white">Terms of Use</Link>
          <a href="mailto:romy@novarasolutions.app" className="inline-flex min-h-11 items-center hover:text-white">romy@novarasolutions.app</a>
        </div>
      </div>
    </footer>
  );
}
