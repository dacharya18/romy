"use client";

import { useRef, type ReactNode } from "react";

/** What a license gets you, going slowly round (owner, 21 Dec 2026, from slideshow.sh: "smaller in font and size and
 *  it keeps scrolling so it's engaging"). It rests while the pointer or the keyboard is on it, and with Reduce
 *  Motion it's a plain list. */

const peach = "bg-peach/12 text-peach";
const sand = "bg-[#DDCBB7]/12 text-[#E9D8C8]";
const sage = "bg-[#82896E]/25 text-[#D3D9BE]";
const clay = "bg-[#A86545]/25 text-[#F0B08C]";
const icons: Record<string, ReactNode> = {
  eye: <><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>,
  hidden: <><path d="m3 3 18 18" /><path d="M10.6 5.1A10.7 10.7 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3 3.8M6.6 6.6A17 17 0 0 0 2 12s3.6 7 10 7a10 10 0 0 0 5.4-1.6" /></>,
  next: <><path d="M4 6h16M4 12h10M4 18h7" /><path d="m17 14 3 3-3 3" /></>,
  film: <><rect x="2" y="6" width="13" height="12" rx="2.5" /><path d="m15 10.5 7-4v11l-7-4" /></>,
  room: <><rect x="3" y="4" width="18" height="16" rx="2.5" /><path d="m3 16 5-5 4 4 3-3 6 6" /><circle cx="15.5" cy="8.5" r="1.3" /></>,
  file: <><path d="M14 2.5H7a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-12z" /><path d="M14 2.5v5h5M8.5 13h7M8.5 17h5" /></>,
  mic: <><rect x="9" y="2.5" width="6" height="12" rx="3" /><path d="M5 11.5a7 7 0 0 0 14 0M12 18.5v3" /></>,
  talk: <><path d="M21 12a8 8 0 0 1-8 8H4l2-3.2A8 8 0 1 1 21 12z" /></>,
  wait: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></>,
  words: <><rect x="2.5" y="5" width="19" height="14" rx="3" /><path d="M6.5 14.5h5M14 14.5h3.5M6.5 11h3M12 11h5.5" /></>,
  lock: <><rect x="4.5" y="10.5" width="15" height="10.5" rx="2.5" /><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" /></>,
  logo: <><path d="M5 20C3 9 11 4 21 4c0 10-5 17-14 16" /><path d="M5 21c2.4-5.8 6.4-10 10.6-12" /></>,
  again: <><path d="M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.2L3 16M3 21v-5h5" /></>,
};
const outcomes: [string, string, string, string, keyof typeof icons][] = [
  ["Look people", "in the eye", "on every call", peach, "eye"],
  ["Keep", "your notes", "to yourself on a share", sand, "hidden"],
  ["Know", "what comes next", "every time", sage, "next"],
  ["Finish", "the video", "you keep putting off", clay, "film"],
  ["Stop to think,", "it waits", "for you", sage, "wait"],
  ["Look good", "in any room", "you pick", peach, "room"],
  ["Turn", "a Word file or PDF", "into your script", sand, "file"],
  ["Post it", "with captions", "already on", clay, "words"],
  ["Put", "your logo", "on every video", peach, "logo"],
  ["Get", "the voiceover", "done in one sitting", sage, "mic"],
  ["Sound sure", "in a new language", "", peach, "talk"],
  ["Walk in", "well practiced", "", sand, "again"],
  ["Your voice stays", "on your Mac", "", clay, "lock"],
];

export default function LicenseOutcomes() {
  const row = ([before, chip, after, tone, icon]: (typeof outcomes)[number], hidden: boolean) => (
    <li key={`${chip}${hidden}`} aria-hidden={hidden || undefined} className={`flex h-[46px] items-center whitespace-nowrap ${hidden ? "license-again" : ""}`}>
      {before}
      <span className={`mx-1.5 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-bold ${tone}`}>
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[15px] w-[15px]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">{icons[icon]}</svg>
        {chip}
      </span>
      {after}
    </li>
  );
  return (
    <div className="license-window mx-auto h-[368px] w-full max-w-[400px] overflow-hidden">
      <ul className="license-roll text-[14px] text-[#A9A29B] max-[379px]:text-[13px] sm:text-[16px]">
        {outcomes.map((one) => row(one, false))}
        {outcomes.map((one) => row(one, true))}
      </ul>
    </div>
  );
}

/** The card leans towards the pointer: left, right, up or down, and settles back when it leaves (owner, 21 Dec
 *  2026, from slideshow.sh). A light follows the pointer across the metal. Touch screens and Reduce Motion keep it still. */
export function LeaningCard({ children, className = "", label }: { children: ReactNode; className?: string; label: string }) {
  const card = useRef<HTMLDivElement>(null);
  const lean = (x: number, y: number) => {
    const at = card.current?.style;
    at?.setProperty("--lean-y", `${(x - 0.5) * 30}deg`);
    at?.setProperty("--lean-x", `${(0.5 - y) * 20}deg`);
    at?.setProperty("--shine-x", `${x * 100}%`);
    at?.setProperty("--shine-y", `${y * 100}%`);
  };
  return (
    <div
      role="img"
      aria-label={label}
      className={`[perspective:1100px] ${className}`}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const box = event.currentTarget.getBoundingClientRect();
        card.current?.setAttribute("data-held", "");
        lean((event.clientX - box.left) / box.width, (event.clientY - box.top) / box.height);
      }}
      onPointerLeave={() => {
        card.current?.removeAttribute("data-held");
        ["--lean-x", "--lean-y", "--shine-x", "--shine-y"].forEach((name) => card.current?.style.removeProperty(name));
      }}
    >
      <div ref={card} className="license-card relative flex aspect-[1.586/1] w-full flex-col justify-between overflow-hidden rounded-[22px] p-5 text-[#1A1614] sm:p-7">
        <div aria-hidden="true" className="license-shine pointer-events-none absolute inset-0" />
        {children}
      </div>
    </div>
  );
}
