"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Headline } from "./Marked";

/** The background behind you, changed (owner, 21 Dec 2026: "green screen, common backgrounds etc and add those
 *  features in the site"). Each picture is what the Mac app itself makes, from the same frame of the AI-made
 *  woman, so she's labelled. It changes by itself until one is picked; with Reduce Motion on, it stays put. */

const choices: [string, string][] = [
  ["yours", "Your room"],
  ["office", "Office"],
  ["books", "Bookshelf"],
  ["cafe", "Café"],
  ["living", "Living room"],
  ["city", "City at night"],
  ["green", "Green screen"],
];
const stepMs = 2000;

export default function MacBackgrounds() {
  const [index, setIndex] = useState(1);
  const [picked, setPicked] = useState(false);

  useEffect(() => {
    if (picked || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") setIndex((i) => (i + 1) % choices.length);
    }, stepMs);
    return () => window.clearInterval(timer);
  }, [picked]);

  return (
    <section className="mx-auto max-w-5xl px-4 py-12" id="backgrounds">
      <h2 className="text-center text-[2rem] leading-tight font-extrabold tracking-[-0.025em] text-balance text-white sm:text-[2.6rem]">
        <Headline text="Look good on camera in any room" word="in any room" />
      </h2>
      <p className="mx-auto mt-4 max-w-xl text-center text-[18px] leading-relaxed text-pretty text-[#BDB6AF]">
        Pick what&rsquo;s behind you before you record, or change it after. Blur your room, choose a new one or use your own picture.
      </p>
      <div className="relative mx-auto mt-8 aspect-video w-full max-w-[860px] overflow-hidden rounded-2xl border border-white/10 bg-[#141416]">
        {choices.map(([file, name], i) => (
          <Image
            key={file}
            src={`/mac/backgrounds/${file}.webp`}
            alt={i === index ? `A woman filming in Romy for Mac (an illustration, made with AI). Background: ${name}` : ""}
            aria-hidden={i !== index}
            fill
            sizes="(min-width: 900px) 860px, 100vw"
            quality={90}
            className={`object-cover transition-opacity duration-300 motion-reduce:transition-none ${i === index ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        <span className="absolute bottom-3 left-3 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white">Illustration</span>
      </div>
      <div role="radiogroup" aria-label="Background" className="mt-5 flex flex-wrap justify-center gap-2">
        {choices.map(([file, name], i) => {
          const on = i === index;
          return (
            <button
              key={file}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => {
                setPicked(true);
                setIndex(i);
              }}
              className={`min-h-11 cursor-pointer rounded-full border px-4 text-[15px] font-semibold transition-colors duration-200 motion-reduce:transition-none ${
                on ? "border-peach bg-peach text-[#1A1310]" : "border-white/15 bg-[#17171A] text-[#C9C2BB] hover:text-white"
              }`}
            >
              {name}
            </button>
          );
        })}
      </div>
    </section>
  );
}
