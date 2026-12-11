import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 bg-forest text-sand-deep">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-10 text-[15px] sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Novara LLC. All rights reserved.</p>
        <div className="flex flex-wrap gap-x-5 gap-y-2 font-semibold">
          <Link href="/#pricing" className="hover:text-cream">Pricing</Link>
          <Link href="/support" className="hover:text-cream">Support</Link>
          <Link href="/privacy" className="hover:text-cream">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-cream">Terms of Use</Link>
          <a href="mailto:support@novarasolutions.app" className="hover:text-cream">support@novarasolutions.app</a>
        </div>
      </div>
    </footer>
  );
}
