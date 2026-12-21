"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import HeroTabs from "./HeroTabs";
import { Marked } from "./Marked";

/** Each step of the Mac hero: the words that finish "Know what to say…", the tab, and the real Mac
 *  screens for it (captured from the app, 19 Dec 2026): the script under the camera with a script
 *  for that use, and the Romy window that goes with it. Sizes are in the screen's points. */
const slides = [
  { words: "in your videos", tab: "Videos", key: "videos", w: 1100, h: 688, full: true, illustration: true, alt: "A launch video's script under the Mac's camera, over Romy's camera filling the screen, with a woman about to record (an illustration, made with AI)" },
  { words: "on every call", tab: "Calls", key: "calls", w: 520, h: 212, alt: "Notes for a team meeting under the Mac's camera, the words already said in peach, with Romy's small bar of controls below" },
  { words: "in every demo", tab: "Demos", key: "demos", w: 520, h: 212, alt: "A product demo's script under the Mac's camera, the words already said in peach" },
  { words: "in webinars", tab: "Webinars", key: "webinars", w: 520, h: 212, alt: "The opening of a webinar under the Mac's camera, the words already said in peach" },
  { words: "in voiceovers", tab: "Voiceovers", key: "voiceovers", w: 520, h: 212, alt: "A podcast intro under the Mac's camera, above Romy's small voiceover bar with its record button" },
  { words: "in a new language", tab: "Languages", key: "practice", w: 520, h: 212, alt: "A short Spanish script under the Mac's camera, being practised a sentence at a time" },
] as const;

const stepMs = 2000;

/** The screen the pictures sit on, in points, a little smaller than a MacBook's so the script reads
 *  at a glance. Windows are shown a little smaller than captured (they can be any size). */
const screen = { w: 1100, h: 688 };
/** The script under the camera: 440 points wide, as the app makes it. */
const panel = { w: 440, h: 138 };
const pct = (part: number, whole: number) => `${(part / whole) * 100}%`;
/** How wide a window is shown on the screen, in points. */
const shownWidth = (slide: { h: number }) => (slide.h > 450 ? 470 : 480);

const noChanges = () => () => {};
/** The view a link asks for, e.g. romy.video/mac?view=demos, or -1. */
function linkedView() {
  const view = new URLSearchParams(window.location.search).get("view")?.toLowerCase();
  return slides.findIndex((slide) => slide.tab.toLowerCase() === view || slide.key === view);
}

/** The Mac hero (owner, 19 Dec 2026: "rotating Know what to say on every call", every use that sells):
 *  the headline's last words and the Mac screen below move through calls, demos, videos, webinars,
 *  voiceovers and languages together, a step every 2 seconds. Tapping a tab picks one and stops the
 *  cycle; with Reduce Motion on, nothing moves by itself. On phones the picture closes in on the
 *  camera, so the script can be read. */
export default function MacHero({ children }: { children: ReactNode }) {
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const linked = useSyncExternalStore(noChanges, linkedView, () => -1);
  const index = picked ?? (linked >= 0 ? linked : step);
  const auto = picked === null && linked < 0;
  const tabs = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!auto) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") setStep((i) => (i + 1) % slides.length);
    }, stepMs);
    return () => window.clearInterval(timer);
  }, [auto]);

  // On phones the tabs scroll sideways: keep the one showing in view, without moving the page.
  useEffect(() => {
    const row = tabs.current;
    const tab = row?.querySelectorAll<HTMLElement>("[role=tab]")[index];
    if (!row || !tab || row.scrollWidth <= row.clientWidth) return;
    const left = tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2;
    row.scrollTo({ left, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [index]);

  return (
    <section className="hero-dots relative overflow-hidden">
      <div className="mx-auto flex max-w-5xl flex-col items-center px-4 pt-12 pb-16 text-center sm:pt-16 lg:pt-12">
        <h1 className="text-[2.3rem] leading-[1.08] font-extrabold tracking-[-0.035em] text-balance text-white min-[400px]:text-[2.6rem] sm:text-[4.1rem] lg:text-[4rem]">
          Know what to say
          <span className="sr-only"> in your videos, on every call, in every demo, in webinars, in voiceovers and in a new language.</span>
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
                <Marked draw after="." key={i === index ? `on-${index}` : "off"}>{slide.words}</Marked>
              </span>
            ))}
          </span>
        </h1>

        {children}

        <HeroTabs
          labels={slides.map((slide) => slide.tab)}
          index={index}
          auto={auto}
          stepMs={stepMs}
          onPick={setPicked}
          controls="mac-screen"
          label="Where Romy for Mac helps"
          rowRef={tabs}
          // Well clear of the buttons, so the page reads as two steps (owner, 21 Dec 2026: too busy).
          className="mt-16 lg:mt-14"
        />

        {/* The Mac: its screen, the notch with the camera in it, and the script hanging from it. */}
        <div id="mac-screen" className="mt-6 w-full max-w-[1000px]">
          <div className="rounded-[1.6rem] bg-[#0E0E10] p-[6px] shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_28px_70px_rgba(0,0,0,0.7)] sm:p-[10px] md:rounded-[1.4rem]">
            <div className="relative aspect-[480/400] overflow-hidden rounded-[1.2rem] bg-[#1A120D] md:aspect-[1100/688] md:rounded-[0.9rem]">
              {/* The whole screen; phones see its top middle, around the camera, at a size that reads. */}
              <div className="absolute top-0 left-[-64.583%] aspect-[1100/688] w-[229.167%] md:left-0 md:w-full">
                {/* A plain warm desktop in Romy's colours, nothing else on it. */}
                <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_115%,#E8A27C_0%,#A86545_32%,#3A2219_68%,#140D0A_100%)]" />
                {slides.map((slide, i) => (
                  <div
                    key={slide.key}
                    aria-hidden={i !== index}
                    className="absolute inset-0 transition-opacity duration-[400ms] ease-out motion-reduce:transition-none"
                    style={{ opacity: i === index ? 1 : 0 }}
                  >
                    {/* The Romy window for this use, under the script. */}
                    <div
                      className="absolute"
                      style={
                        // Filming fills the Mac's screen (owner, 20 Dec 2026); the other uses are a small bar.
                        "full" in slide && slide.full
                          ? { left: 0, top: 0, width: "100%", height: "100%" }
                          : {
                              left: pct((screen.w - shownWidth(slide)) / 2, screen.w),
                              top: pct(slide.h > 450 ? 172 : 226, screen.h),
                              width: pct(shownWidth(slide), screen.w),
                            }
                      }
                    >
                      <Image
                        src={`/mac/hero/${slide.key}-${"full" in slide && slide.full ? "fullscreen" : "window"}.webp`}
                        alt=""
                        width={slide.w * 2}
                        height={slide.h * 2}
                        // The full-screen picture spans the whole Mac (up to 1000px, more on phones, where only the
                        // middle shows): ask for a copy that size, not the small window's.
                        sizes={"full" in slide && slide.full ? "(min-width: 768px) 1000px, 230vw" : "(min-width: 768px) 420px, 330px"}
                        quality={"full" in slide && slide.full ? 90 : undefined}
                        loading="eager"
                        className={"full" in slide && slide.full ? "h-full w-full object-cover" : "h-auto w-full drop-shadow-[0_18px_40px_rgba(0,0,0,0.55)]"}
                        style={"full" in slide && slide.full ? { width: "100%", height: "100%", objectFit: "cover" } : undefined}
                      />
                    </div>
                    {/* The script under the camera, as captured. */}
                    <Image
                      src={`/mac/hero/${slide.key}-panel.webp`}
                      alt={i === index ? slide.alt : ""}
                      width={panel.w * 2}
                      height={panel.h * 2}
                      sizes="(min-width: 768px) 350px, 280px"
                      priority={i === 0}
                      loading="eager"
                      className="absolute top-0 h-auto"
                      style={{ left: pct((screen.w - panel.w) / 2, screen.w), width: pct(panel.w, screen.w) }}
                    />
                  </div>
                ))}
                {/* The notch, with the camera in it: the script sits right under it. */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 flex items-center justify-center rounded-b-[14%_32%] bg-black"
                  style={{ left: pct((screen.w - 186) / 2, screen.w), width: pct(186, screen.w), height: pct(34, screen.h) }}
                >
                  <span className="block aspect-square w-[5.5%] rounded-full bg-[#16161C] shadow-[inset_0_0_0_1px_#26262E]" />
                </div>
              </div>
            </div>
          </div>
          {/* The Mac's base, on wider screens. */}
          <div aria-hidden="true" className="mx-auto hidden h-3 w-[108%] -translate-x-[3.7%] rounded-b-[1.2rem] bg-gradient-to-b from-[#3A3A40] to-[#1C1C20] md:block" />
          {/* Said quietly under the Mac rather than on her picture (owner, 21 Dec 2026). Its room stays when
              she isn't shown, so nothing below moves. */}
          <p
            className="mt-4 text-center text-xs text-white/60 transition-opacity duration-200"
            style={{ opacity: "illustration" in slides[index] && slides[index].illustration ? 1 : 0 }}
            aria-hidden={!("illustration" in slides[index] && slides[index].illustration)}
          >
            The presenter is an illustration, made with AI.
          </p>
        </div>
      </div>
    </section>
  );
}
