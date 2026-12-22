"use client";

import { useRef, useState } from "react";

const round =
  "flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition-colors duration-150 hover:bg-white/30 focus-visible:outline-3 focus-visible:outline-peach motion-reduce:transition-none";

/** "See quick demo", under the hero's two buttons (owner, 22 Dec 2026, from a picture the owner liked): the marketing
 *  video, with sound, over the page. Quieter than the two above it, so they stay the choice. Nothing of the video is fetched
 *  until it's asked for. Upright on a phone, wide elsewhere; its words are in the picture. It closes with the X, Escape or
 *  a click beside it, and by itself when it ends, back on Download for Mac. Its buttons are above the picture: the browser's
 *  own sit on the words along the bottom. Made by Teleprompter's scripts/welcome-film. */
export default function QuickDemo() {
  const page = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [tall, setTall] = useState(false);
  const demo = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  /** The silent film on the page (`MacFilm`), if it was playing: it holds still under the demo and carries on after. */
  const film = useRef<HTMLVideoElement>(null);

  const show = () => {
    const behind = document.querySelector<HTMLVideoElement>("#film video");
    film.current = behind && !behind.paused ? behind : null;
    film.current?.pause();
    setTall(window.matchMedia("(max-width: 639px)").matches);
    setOpen(true);
    page.current?.showModal();
  };
  const close = () => page.current?.close();
  const toggle = () => {
    if (demo.current?.paused) demo.current.play().catch(() => {});
    else demo.current?.pause();
  };
  const closed = () => {
    setOpen(false);
    film.current?.play().catch(() => {});
  };

  return (
    <>
      <button
        type="button"
        onClick={show}
        className="inline-flex min-h-14 cursor-pointer items-center justify-center gap-3 rounded-2xl border border-white/20 bg-white/[0.07] px-6 text-[18px] font-semibold whitespace-nowrap text-white transition-colors duration-150 hover:border-white/35 hover:bg-white/[0.13] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-peach motion-reduce:transition-none"
      >
        <span aria-hidden="true" className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F1F0EC] text-[#141414]">
          <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4" fill="currentColor">
            <path d="M7 4.5v15l12-7.5z" />
          </svg>
        </span>
        See quick demo
      </button>

      <dialog
        ref={page}
        aria-label="Quick demo of Romy for Mac"
        onClose={closed}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        className="m-auto max-h-none max-w-none overflow-visible bg-transparent p-0 text-white backdrop:bg-black/85"
      >
        {open && (
          <div>
            <div className="mb-2 flex justify-between">
              <button type="button" onClick={toggle} aria-label={playing ? "Pause the demo" : "Play the demo"} className={round}>
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                  {playing ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 5v14l11-7z" />}
                </svg>
              </button>
              <button type="button" onClick={close} aria-label="Close the demo" className={round}>
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            </div>
            <video
              ref={demo}
              src={tall ? "/mac/film/demo-tall.mp4" : "/mac/film/demo.mp4"}
              autoPlay
              playsInline
              onClick={toggle}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onEnded={close}
              className={`block cursor-pointer rounded-2xl bg-black shadow-[0_0_0_1px_rgba(255,255,255,0.14)] ${
                tall ? "aspect-[9/16] w-[min(92vw,calc((100dvh-5.5rem)*9/16))]" : "aspect-video w-[min(92vw,1200px,calc((100dvh-6.5rem)*16/9))]"
              }`}
            />
          </div>
        )}
      </dialog>
    </>
  );
}
