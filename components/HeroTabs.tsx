"use client";

import type { CSSProperties, Ref } from "react";

/** The small tabs under a hero's headline (owner, 19 Dec 2026: the big pill bar was "clanky"): plain words,
 *  each over a thin line. While the hero moves on by itself, the line under the view showing fills in step
 *  with it; a picked view's line is simply full. */
export default function HeroTabs({
  labels,
  index,
  auto,
  stepMs,
  onPick,
  controls,
  label,
  rowRef,
  className = "",
}: {
  labels: readonly string[];
  index: number;
  auto: boolean;
  stepMs: number;
  onPick: (i: number) => void;
  controls: string;
  label: string;
  rowRef?: Ref<HTMLDivElement>;
  className?: string;
}) {
  return (
    <div ref={rowRef} className={`-mx-4 w-[calc(100%+2rem)] overflow-x-auto px-4 [scrollbar-width:none] ${className}`}>
      <div role="tablist" aria-label={label} className="mx-auto flex w-max gap-1 sm:gap-2">
        {labels.map((text, i) => {
          const on = i === index;
          return (
            <button
              key={text}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls={controls}
              onClick={() => onPick(i)}
              className={`group relative min-h-11 cursor-pointer px-3 pb-2 text-[15px] font-semibold whitespace-nowrap transition-colors duration-200 motion-reduce:transition-none ${
                on ? "text-white" : "text-[#A9A29B] hover:text-white"
              }`}
            >
              {text}
              <span aria-hidden="true" className={`absolute inset-x-3 bottom-1.5 h-[2px] overflow-hidden rounded-full ${on ? "bg-white/15" : ""}`}>
                {on && (
                  <span
                    // Re-keyed each time, so the line starts filling again with every change.
                    key={auto ? `auto-${index}` : "picked"}
                    className={`block h-full rounded-full bg-peach ${auto ? "tab-fill" : ""}`}
                    style={{ "--tab-ms": `${stepMs}ms` } as CSSProperties}
                  />
                )}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
