"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/mac", label: "Mac" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
  { href: "/support", label: "Support" },
];

/** The header's links. The page you're on is marked, for screen readers too (unvibe check, 12 Dec 2026). */
export default function NavLinks() {
  const path = usePathname();
  return (
    <div className="flex items-center gap-3 text-[14px] font-semibold text-[#D6D0CA] min-[380px]:gap-3.5 min-[380px]:text-[15px] sm:gap-6">
      {links.map(({ href, label }) => {
        const here = href === path;
        return (
          <Link key={href} href={href} aria-current={here ? "page" : undefined}
                className={`py-3 hover:text-peach ${here ? "text-white" : ""}`}>
            {label}
          </Link>
        );
      })}
    </div>
  );
}
