"use client";

import Image from "next/image";
import { Fragment, useEffect, useState, useSyncExternalStore } from "react";
import AppStoreSoon from "./AppStoreSoon";
import { Marked } from "./Marked";

/** Each step of the hero: the words that finish "Always know what to say…" (the app's first screen
 *  says the same), the tab under the button, and the real app screen the phone shows for it. */
const slides = [
  { words: "on camera", tab: "Video", screen: "/screens/2026-12-14/camera.png", illustration: true, alt: "Romy's camera while filming: the script right under the lens, the words already said in peach, above a woman talking to the camera (an illustration, made with AI)" },
  { words: "on video calls", tab: "Calls", screen: "/screens/2026-12-14/call.png", illustration: false, alt: "Notes for a meeting in Romy, on a light page, the first words already said in peach" },
  { words: "in webinars", tab: "Webinars", screen: "/screens/2026-12-14/webinar.png", illustration: false, alt: "The opening of a webinar in Romy, the words already said in peach" },
] as const;

const stepMs = 2000;

/** "Always know what to say" lights up a word at a time once, as if read out on the camera, then
 *  settles (owner, 12 Dec 2026, the studio look). The app's first screen does the same. */
const opening = ["Always", "know", "what", "to", "say"];

/** The view a link asks for, e.g. romy.video/?view=calls, or -1. Read from the address, which
 *  doesn't change while the page is open; -1 on the server. */
const noChanges = () => () => {};
function linkedView() {
  const view = new URLSearchParams(window.location.search).get("view")?.toLowerCase();
  return slides.findIndex((slide) => slide.tab.toLowerCase() === view);
}

/** Where each phone sits. Phones show only the middle one; wider screens show the ones either
 *  side too, smaller and turned slightly outwards. */
const placeClass = {
  center: "z-30 opacity-100",
  right: "z-20 translate-x-[60%] scale-90 opacity-0 md:translate-x-[72%] md:translate-y-[6%] lg:translate-y-[3%] md:rotate-[5deg] md:scale-[0.84] md:opacity-100 lg:translate-x-[88%] xl:translate-x-[100%]",
  left: "z-20 -translate-x-[60%] scale-90 opacity-0 md:-translate-x-[72%] md:translate-y-[6%] lg:translate-y-[3%] md:-rotate-[5deg] md:scale-[0.84] md:opacity-100 lg:-translate-x-[88%] xl:-translate-x-[100%]",
  back: "z-10 scale-[0.7] opacity-0",
} as const;

/** The centered hero: the headline's last words and the phone below move through filming, video calls
 *  and webinars together. Tapping a tab picks one and stops the cycle; with Reduce Motion
 *  on, nothing moves on its own. Every line sits in the same grid cell, so nothing jumps. */
export default function RotatingHero() {
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  // A link can open on one view, which stays put, like a tapped tab.
  const linked = useSyncExternalStore(noChanges, linkedView, () => -1);
  const index = picked ?? (linked >= 0 ? linked : step);
  const auto = picked === null && linked < 0;
  const pick = (i: number) => setPicked(i);
  const [lit, setLit] = useState(-1);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers = opening.map((_, i) => window.setTimeout(() => setLit(i), 500 + i * 240));
    timers.push(window.setTimeout(() => setLit(-1), 500 + opening.length * 240 + 800));
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, []);

  useEffect(() => {
    if (!auto) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (still.matches) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") setStep((i) => (i + 1) % slides.length);
    }, stepMs);
    return () => window.clearInterval(timer);
  }, [auto]);

  return (
    <section className="hero-dots relative overflow-hidden">
      <div className="mx-auto flex max-w-5xl flex-col items-center px-4 pt-12 pb-14 text-center sm:pt-20 lg:pt-10">
        <h1 className="text-[2.85rem] leading-[1.06] font-extrabold tracking-[-0.035em] text-balance text-white sm:text-[4.1rem] lg:text-[4rem]">
          {opening.map((word, i) => (
            <Fragment key={word}>
              {i > 0 && " "}
              <span className="transition-colors duration-200 motion-reduce:transition-none" style={{ color: i <= lit ? "#E8A27C" : undefined }}>{word}</span>
            </Fragment>
          ))}
          <span className="sr-only"> on camera, on video calls and in webinars.</span>
          <span aria-hidden="true" className="grid justify-items-center">
            {slides.map((slide, i) => (
              <span
                key={slide.words}
                className="col-start-1 row-start-1 pb-[0.12em] transition-[opacity,transform] duration-[400ms] ease-out motion-reduce:transition-none"
                style={{
                  opacity: i === index ? 1 : 0,
                  transform: i === index ? "none" : `translateY(${i < index ? "-0.35em" : "0.35em"})`,
                }}
              >
                {/* Re-keyed when it comes round again, so its line draws in each time. */}
                <Marked draw after="." key={i === index ? `on-${index}` : "off"}>{slide.words}</Marked>
              </span>
            ))}
          </span>
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-balance text-[#BDB6AF] sm:text-xl lg:mt-3 lg:max-w-2xl">
          Make more videos, with less effort. Your script scrolls right under the lens as you talk.
        </p>

        <div className="mt-8 flex flex-col items-center gap-3 lg:mt-5">
          <AppStoreSoon />
        </div>

        <div role="tablist" aria-label="Where Romy helps" className="mt-12 flex rounded-full border lg:mt-6 border-white/10 bg-white/[0.06] p-1">
          {slides.map((slide, i) => (
            <button
              key={slide.tab}
              role="tab"
              type="button"
              aria-selected={i === index}
              aria-controls="hero-phone"
              onClick={() => pick(i)}
              className={`min-h-11 rounded-full px-4 text-[15px] font-semibold transition-colors sm:px-6 ${
                i === index ? "bg-peach text-[#1A120D]" : "text-[#BDB6AF] hover:text-white"
              }`}
            >
              {slide.tab}
            </button>
          ))}
        </div>

        {/* The phones: the view picked in the middle, the ones before and after it either side
            (on wider screens), all gliding one step left with each change. */}
        <div id="hero-phone" className="mt-8 grid lg:mt-5 w-[290px] sm:w-[320px] lg:w-[340px]">
          {slides.map((slide, i) => {
            const place = (i - index + slides.length) % slides.length;
            const side = place === 1 || place === slides.length - 1;
            return (
              <div
                key={slide.screen}
                aria-hidden={place !== 0}
                onClick={side ? () => pick(i) : undefined}
                className={`relative col-start-1 row-start-1 transition-[translate,rotate,scale,opacity] duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  placeClass[place === 0 ? "center" : place === 1 ? "right" : place === slides.length - 1 ? "left" : "back"]
                } ${side ? "cursor-pointer" : ""}`}
              >
                <div className="rounded-[2.6rem] bg-[#1A1A1D] p-2.5 shadow-[0_0_0_1px_#2A2A2E,0_30px_90px_rgba(232,162,124,0.2)]">
                  {/* Dark while the screen loads, like the camera, never a white flash. */}
                  <div className="relative overflow-hidden rounded-[2.1rem] bg-[#161616]">
                  {/* The Dynamic Island, where the iPhone has it, so the screen reads as a phone. */}
                  <div aria-hidden="true" className="absolute top-[1.3%] left-1/2 z-10 aspect-[125/37] w-[31%] -translate-x-1/2 rounded-full bg-black" />
                  <Image
                    src={slide.screen}
                    alt={place === 0 ? slide.alt : ""}
                    width={603}
                    height={1311}
                    priority={i === 0}
                    loading="eager"
                    className="h-auto w-full"
                  />
                  {/* She's made with AI (owner, 12 Dec 2026), so her picture says so: small and see-through in its
                      bottom-left corner, there for anyone who looks without pulling the eye (owner, 13 Dec 2026). */}
                  {slide.illustration && (
                    <span className="absolute bottom-[3.5%] left-[6%] rounded-full bg-black/35 px-1.5 py-px text-[9px] font-semibold text-white/90">Illustration</span>
                  )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
