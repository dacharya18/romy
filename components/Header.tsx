import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-white/10 bg-[#0B0B0C]">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5">
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3" aria-label="Romy home">
          <Image src="/app-icon.png" alt="" width={52} height={52} className="h-10 w-10 rounded-[22%] sm:h-[52px] sm:w-[52px]" priority />
          <span className="text-[1.6rem] leading-none font-extrabold tracking-[-0.03em] text-white sm:text-[1.9rem]">Romy</span>
        </Link>
        {/* Three links fit beside the name on a 360px phone; Privacy and Terms are in the footer. */}
        <div className="flex items-center gap-3.5 text-[15px] font-semibold text-[#D6D0CA] sm:gap-6">
          <Link href="/#pricing" className="py-3 hover:text-peach">Pricing</Link>
          <Link href="/#faq" className="py-3 hover:text-peach">FAQ</Link>
          <Link href="/support" className="py-3 hover:text-peach">Support</Link>
        </div>
      </nav>
    </header>
  );
}
