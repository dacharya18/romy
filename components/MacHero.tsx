"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Marked } from "./Marked";

/** The Mac hero (owner, 21 Dec 2026: the six tabs of uses were "too redundant and confusing"; replaced
 *  with the two things that sell it, shown once; "on camera", not "on every call": it's for videos too, owner, 21 Dec 2026): a call on a Mac, the script under the camera reading
 *  itself word by word, and one switch between what you see and what the people on the call see. It
 *  flips by itself until it's picked; with Reduce Motion on, nothing moves by itself. Drawn, not
 *  captured: no person and no invented numbers. */

const sentences = [
  "Thanks for joining, everyone.",
  "The launch moves to Thursday, so support has time to prepare.",
  "Please send me your budgets by Friday.",
  "That's all from me, so you get ten minutes back.",
];
const wordMs = 300;
const flipMs = 5200;

/** Where the reading is: which sentence, and how many of its words are said. */
function useReading(still: boolean) {
  const [at, setAt] = useState({ sentence: 0, word: 0 });
  useEffect(() => {
    if (still) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      setAt(({ sentence, word }) => {
        const words = sentences[sentence].split(" ").length;
        // A short pause at the end of each sentence, as a speaker takes a breath.
        if (word < words + 2) return { sentence, word: word + 1 };
        return { sentence: (sentence + 1) % sentences.length, word: 0 };
      });
    }, wordMs);
    return () => window.clearInterval(timer);
  }, [still]);
  return still ? { sentence: 1, word: 6 } : at;
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  return reduced;
}

export default function MacHero({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const [theirs, setTheirs] = useState(false);
  const [picked, setPicked] = useState(false);
  const { sentence, word } = useReading(reduced);

  useEffect(() => {
    if (picked || reduced) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") setTheirs((t) => !t);
    }, flipMs);
    return () => window.clearInterval(timer);
  }, [picked, reduced]);

  const pick = (value: boolean) => {
    setPicked(true);
    setTheirs(value);
  };

  const before = sentences[(sentence + sentences.length - 1) % sentences.length];
  const words = sentences[sentence].split(" ");
  const choices: [string, boolean][] = [
    ["What you see", false],
    ["What they see", true],
  ];

  return (
    <section className="hero-dots relative overflow-hidden">
      <div className="mx-auto flex max-w-5xl flex-col items-center px-4 pt-12 pb-16 text-center sm:pt-16 lg:pt-12">
        <h1 className="text-[2.3rem] leading-[1.08] font-extrabold tracking-[-0.035em] text-balance text-white min-[400px]:text-[2.6rem] sm:text-[4.1rem] lg:text-[4rem]">
          Know what to say <Marked draw after=".">on camera</Marked>
        </h1>

        {children}

        {/* One switch: the same Mac, as you see it and as the call sees it. */}
        <div role="radiogroup" aria-label="Whose screen" className="mt-14 inline-flex rounded-full border border-white/10 bg-[#17171A] p-1 lg:mt-12">
          {choices.map(([label, value]) => {
            const on = theirs === value;
            return (
              <button
                key={label}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => pick(value)}
                className={`min-h-11 cursor-pointer rounded-full px-5 text-[15px] font-semibold transition-colors duration-200 motion-reduce:transition-none ${
                  on ? "bg-peach text-[#1A1310]" : "text-[#A9A29B] hover:text-white"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* The Mac, with a call on it. */}
        <div className="mt-6 w-full max-w-[1000px]">
          <div className="keep-dark rounded-[1.6rem] bg-[#0E0E10] p-[6px] shadow-[0_0_0_1px_rgba(0,0,0,0.12),0_24px_60px_rgba(0,0,0,0.22)] sm:p-[10px] md:rounded-[1.4rem]">
            <div className="relative aspect-[4/3.4] overflow-hidden rounded-[1.2rem] bg-[#1B1B1F] sm:aspect-[16/10] md:rounded-[0.9rem]">
              {/* The call: a shared slide and the people on it, drawn plainly. */}
              <div aria-hidden="true" className="absolute inset-0">
                <div className="absolute inset-x-[6%] top-[19%] bottom-[22%] rounded-xl bg-[#F6F1EA] sm:inset-x-[14%]">
                  <div className="absolute inset-x-[10%] top-[22%]">
                    <div className="h-[clamp(8px,1.6vw,16px)] w-[48%] rounded-full bg-[#264025]" />
                    <div className="mt-[4%] h-[clamp(5px,0.8vw,8px)] w-[74%] rounded-full bg-[#264025]/25" />
                    <div className="mt-[2.5%] h-[clamp(5px,0.8vw,8px)] w-[62%] rounded-full bg-[#264025]/25" />
                  </div>
                  <div className="absolute bottom-[14%] left-[10%] flex h-[34%] w-[40%] items-end gap-[6%]">
                    {[45, 70, 58, 92].map((h) => (
                      <div key={h} className="flex-1 rounded-t-md bg-[#A86545]/85" style={{ height: `${h}%` }} />
                    ))}
                  </div>
                </div>
                <div className="absolute inset-x-[6%] bottom-[5%] flex h-[12%] gap-[2%] sm:inset-x-[14%]">
                  {["#82896E", "#A86545", "#DDCBB7", "#264025"].map((tone) => (
                    <div key={tone} className="flex flex-1 items-center justify-center rounded-lg bg-[#26262B]">
                      <span className="block aspect-square h-[55%] rounded-full opacity-80" style={{ background: tone }} />
                    </div>
                  ))}
                </div>
                {/* The share's own banner, so it's clear a screen is being shared (owner, 21 Dec 2026: keep it). */}
                <div className="absolute top-[11%] left-1/2 -translate-x-1/2 rounded-full bg-[#2E7D4F] px-3 py-1 text-[clamp(9px,1vw,12px)] font-semibold whitespace-nowrap text-white">
                  You&rsquo;re sharing your screen
                </div>
              </div>

              {/* The script under the camera: only on your own screen. */}
              <div
                className="absolute top-0 left-1/2 w-[74%] rounded-b-[1.4rem] bg-black px-[4%] pt-[6.5%] pb-[2.5%] text-center shadow-[0_14px_40px_rgba(0,0,0,0.55)] transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none sm:w-[42%] sm:rounded-b-[1.6rem] sm:pt-[4.2%]"
                style={{ opacity: theirs ? 0 : 1, transform: `translateX(-50%) translateY(${theirs ? "-12px" : "0"})` }}
                aria-hidden={theirs}
              >
                <p className="truncate text-[clamp(10px,1.25vw,14px)] font-bold text-peach/70">{before}</p>
                <p className="mt-1 min-h-[2.6em] text-[clamp(13px,1.75vw,20px)] leading-snug font-bold text-balance">
                  {words.map((w, i) => (
                    <span key={i} className={`transition-colors duration-200 motion-reduce:transition-none ${i < word ? "text-peach" : "text-white"}`}>
                      {w}
                      {i < words.length - 1 ? " " : ""}
                    </span>
                  ))}
                </p>
              </div>

              {/* The notch, with the camera in it. */}
              {/* Only on your own Mac: the people on the call see the screen, not the notch (owner, 21 Dec 2026). */}
              <div
                aria-hidden="true"
                className="absolute top-0 left-1/2 flex h-[5%] w-[24%] -translate-x-1/2 items-center justify-center rounded-b-xl bg-black transition-opacity duration-300 motion-reduce:transition-none sm:w-[17%]"
                style={{ opacity: theirs ? 0 : 1 }}
              >
                <span className="block aspect-square h-[38%] rounded-full bg-[#16161C] shadow-[inset_0_0_0_1px_#26262E]" />
              </div>
            </div>
          </div>
          {/* The Mac's base, on wider screens. */}
          <div aria-hidden="true" className="mx-auto hidden h-3 w-[108%] -translate-x-[3.7%] rounded-b-[1.2rem] bg-gradient-to-b from-[#3A3A40] to-[#1C1C20] md:block" />
          <p className="mt-5 text-center text-[15px] text-[#A9A29B]" aria-live="polite">
            {theirs ? "Calls and recordings see your screen, never your script." : "Your script sits under the camera and moves with your voice."}
          </p>
        </div>
      </div>
    </section>
  );
}
