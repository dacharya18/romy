import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-paper">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Romy home">
          <Image src="/app-icon.png" alt="" width={44} height={44} className="h-10 w-10 rounded-[22%] sm:h-11 sm:w-11" priority />
          <span className="text-[1.7rem] leading-none font-extrabold tracking-[-0.04em] text-ink sm:text-[1.95rem]">
            romy<span className="text-pop">.</span>
          </span>
        </Link>
        {/* Three links fit beside the name on a 360px phone; Privacy and Terms are in the footer. */}
        <div className="flex items-center gap-3.5 text-base font-bold text-ink sm:gap-6">
          <Link href="/#pricing" className="py-3 hover:text-pop">Pricing</Link>
          <Link href="/#faq" className="py-3 hover:text-pop">FAQ</Link>
          <Link href="/support" className="py-3 hover:text-pop">Support</Link>
        </div>
      </nav>
    </header>
  );
}
