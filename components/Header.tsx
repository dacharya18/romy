import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-forest/10 bg-sand">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5">
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3" aria-label="Romy home">
          <Image src="/app-icon.png" alt="" width={52} height={52} className="h-10 w-10 rounded-[22%] sm:h-[52px] sm:w-[52px]" priority />
          <span className="font-serif text-[1.85rem] leading-none text-forest sm:text-[2.3rem]">Romy</span>
        </Link>
        {/* Three links fit beside the name on a 360px phone; Privacy and Terms are in the footer. */}
        <div className="flex items-center gap-3.5 text-[15px] font-semibold text-forest sm:gap-6">
          <Link href="/#pricing" className="py-3 hover:text-rust">Pricing</Link>
          <Link href="/#faq" className="py-3 hover:text-rust">FAQ</Link>
          <Link href="/support" className="py-3 hover:text-rust">Support</Link>
        </div>
      </nav>
    </header>
  );
}
