import Image from "next/image";
import Link from "next/link";
import NavLinks from "./NavLinks";
import NotchCue from "./NotchCue";

export default function Header() {
  return (
    <header className="relative border-b border-white/10 bg-[#0B0B0C]">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5">
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3" aria-label="Romy home">
          <Image src="/app-icon.png" alt="" width={52} height={52} className="h-10 w-10 rounded-[22%] sm:h-[52px] sm:w-[52px]" priority />
          <span className="text-[1.6rem] leading-none font-extrabold tracking-[-0.03em] text-white sm:text-[1.9rem]">Romy</span>
        </Link>
        {/* Four links fit beside the name on a 360px phone (a size smaller under 380px, since Mac joined them on 19 Dec
            2026); Privacy and Terms are in the footer. */}
        <NavLinks />
      </nav>
      <NotchCue />
    </header>
  );
}
