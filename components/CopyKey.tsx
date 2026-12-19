"use client";

import { useState } from "react";

/** The license key in a box, with a button that copies it. */
export default function CopyKey({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="rounded-2xl border border-white/15 bg-[#17171A] p-4 text-left">
      <p className="font-mono text-[13px] leading-relaxed break-all text-[#E6E1DC] select-all">{text}</p>
      <button
        type="button"
        onClick={async () => {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 2500);
        }}
        className="mt-3 inline-flex min-h-11 items-center rounded-full border border-white/20 px-5 text-[15px] font-semibold text-white hover:border-peach"
      >
        {copied ? "Copied" : "Copy key"}
      </button>
    </div>
  );
}
