import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 bg-ink text-paper">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-10 text-[15px] sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Novara LLC. All rights reserved.</p>
        <div className="flex flex-wrap gap-x-5 gap-y-2 font-bold">
          <Link href="/#pricing" className="hover:text-sun">Pricing</Link>
          <Link href="/support" className="hover:text-sun">Support</Link>
          <Link href="/privacy" className="hover:text-sun">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-sun">Terms of Use</Link>
          <a href="mailto:support@novarasolutions.app" className="hover:text-sun">support@novarasolutions.app</a>
        </div>
      </div>
    </footer>
  );
}
