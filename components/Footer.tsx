import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 bg-black text-[#A9A29B]">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-10 text-[15px] sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Novara LLC. All rights reserved.</p>
        <div className="flex flex-wrap gap-x-5 gap-y-2 font-semibold">
          <Link href="/#pricing" className="hover:text-white">Pricing</Link>
          <Link href="/support" className="hover:text-white">Support</Link>
          <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-white">Terms of Use</Link>
          <a href="mailto:support@novarasolutions.app" className="hover:text-white">support@novarasolutions.app</a>
        </div>
      </div>
    </footer>
  );
}
