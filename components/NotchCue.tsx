"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** Where Romy sits, shown where it really would: hanging from the top middle of the page, as it hangs from
 *  a Mac's notch, from the top edge of the window, in the header between the name and the links (owner, 21 Dec 2026, after notchie.app). Desktop only; its words light up once, as if read,
 *  and stay still with Reduce Motion. Screen readers skip it: the hero says the same. */
const words = "Your script sits right here, under the camera.".split(" ");

export default function NotchCue() {
  const onMac = usePathname() === "/mac";
  const [lit, setLit] = useState(0);

  useEffect(() => {
    if (!onMac) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLit(words.length);
      return;
    }
    let i = 0;
    const start = setTimeout(function step() {
      i += 1;
      setLit(i);
      if (i < words.length) timer = setTimeout(step, 260);
    }, 900);
    let timer = start;
    return () => clearTimeout(timer);
  }, [onMac]);

  if (!onMac) return null;

  return (
    <div aria-hidden="true" className="keep-dark pointer-events-none absolute top-0 left-1/2 z-10 hidden -translate-x-1/2 lg:block">
      <div className="rounded-b-[22px] bg-black px-7 pt-2.5 pb-3 shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_12px_30px_rgba(0,0,0,0.5)]">
        <p className="text-[15px] font-bold whitespace-nowrap">
          {words.map((word, i) => (
            <span key={i} className={`transition-colors duration-300 motion-reduce:transition-none ${i < lit ? "text-peach" : "text-white/55"}`}>
              {word}{i < words.length - 1 ? " " : ""}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}
