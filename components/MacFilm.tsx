"use client";

import { useEffect, useRef, useState } from "react";
import DownloadForMac from "./DownloadForMac";

/** The film (owner, 21 Dec 2026: the sixteen boxes were "too much info, no one would read"; "auto playable demo
 *  video", the laptop "angled and cinematic", "show user how it helps them with call to action"). Silent, 24
 *  seconds, round and round. The lines are text on the page, in step with the picture, so they're sharp on a phone.
 *  It's drawn in 3D (Teleprompter's scripts/film), with people made with AI, so it's labelled. It plays only while
 *  it's in view, can be stopped, and with Reduce Motion waits to be asked. */

const lines: [number, string][] = [
  [0, "Never freeze on camera again."],
  [4.9, "Look people in the eye."],
  [9.2, "Stop to think. It waits for you."],
  [13.5, "Share your screen, not your notes."],
  [18.2, "Finish the video today."],
  [22.3, "Always know what to say."],
];

/** The still picture is this moment of the film, so the film carries on from it instead of starting in the dark. */
const stillAt = 40 / 30;

export default function MacFilm() {
  const video = useRef<HTMLVideoElement>(null);
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(false);
  /** The still picture stays until the film has a frame of its own to show. */
  const [started, setStarted] = useState(false);
  /** Stopped by the person, or never started for them: it stays that way until they press play. */
  const stopped = useRef(false);

  useEffect(() => {
    const film = video.current;
    if (!film) return;
    stopped.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !stopped.current) film.play().catch(() => {});
        else film.pause();
      },
      { threshold: 0.35 },
    );
    watcher.observe(film);
    return () => watcher.disconnect();
  }, []);

  const toggle = () => {
    const film = video.current;
    if (!film) return;
    stopped.current = !film.paused;
    if (film.paused) film.play().catch(() => {});
    else film.pause();
  };

  return (
    <div id="film" className="mt-12 w-full lg:mt-10">
      <h2 className="sr-only">See how Romy helps you on camera</h2>
      {/* The words sit under the picture, never over it: they covered faces and captions. */}
      <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#121011]">
        <div className="relative aspect-square w-full overflow-hidden bg-[#0E0A08] sm:aspect-video">
          <video
            ref={video}
            muted
            loop
            playsInline
            preload="none"
            aria-label="A MacBook with your script under its camera, turning peach as you say it: on a call, sharing a screen, and filming a video"
            className="absolute inset-0 h-full w-full object-cover"
            onLoadedMetadata={(event) => {
              event.currentTarget.currentTime = stillAt;
            }}
            onPlay={() => setPlaying(true)}
            onPlaying={() => setStarted(true)}
            onPause={() => setPlaying(false)}
            onTimeUpdate={(event) => {
              const now = event.currentTarget.currentTime;
              setAt(lines.reduce((found, [from], i) => (now >= from ? i : found), 0));
            }}
          >
            <source src="/mac/film/romy-tall.mp4" type="video/mp4" media="(max-width: 639px)" />
            <source src="/mac/film/romy.mp4" type="video/mp4" />
          </video>
          {/* The first picture, until it plays: a poster can't change with the screen's shape, this can. */}
          <picture className={`pointer-events-none absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none ${started ? "opacity-0" : "opacity-100"}`}>
            <source srcSet="/mac/film/romy-tall.webp" media="(max-width: 639px)" />
            <img src="/mac/film/romy.webp" alt="" className="h-full w-full object-cover" />
          </picture>

          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? "Pause the film" : "Play the film"}
            className="absolute top-3 right-3 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-black/45 text-white transition-colors duration-150 hover:bg-black/70 focus-visible:outline-3 focus-visible:outline-peach motion-reduce:transition-none"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
              {playing ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 5v14l11-7z" />}
            </svg>
          </button>
          <span className="absolute top-4 left-4 rounded-full bg-black/45 px-2.5 py-1 text-[11px] font-semibold text-white/90">Illustration</span>
        </div>
        <div className="flex flex-col items-center gap-4 px-5 pt-5 pb-6 text-center sm:flex-row sm:justify-between sm:gap-8 sm:px-8 sm:py-6 sm:text-left">
          <div className="grid items-center">
            {lines.map(([, line], i) => (
              <p
                key={line}
                className={`col-start-1 row-start-1 text-[1.6rem] leading-[1.15] font-extrabold tracking-[-0.03em] text-balance text-white transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none sm:text-[1.75rem] lg:text-[2.1rem] ${
                  i === at ? "translate-y-0 opacity-100" : i < at ? "-translate-y-2 opacity-0" : "translate-y-2 opacity-0"
                }`}
              >
                {line}
              </p>
            ))}
          </div>
          <DownloadForMac className="shrink-0" />
        </div>
      </div>
    </div>
  );
}
