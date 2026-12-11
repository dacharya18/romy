import type { ReactNode } from "react";

/** Words with a hand-drawn terracotta line under them, like the app's headings. `draw` makes the
 *  line draw itself in (used when the hero's words change). */
export function Marked({ children, draw = false }: { children: ReactNode; draw?: boolean }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      {children}
      <svg aria-hidden="true" viewBox="0 0 100 16" preserveAspectRatio="none"
           className="pointer-events-none absolute -bottom-[0.14em] left-[-3%] h-[0.26em] w-[106%] overflow-visible">
        <path d="M3 11 C 30 15, 65 8, 97 5" fill="none" stroke="#a86545" strokeOpacity="0.85" strokeWidth="5"
              strokeLinecap="round" pathLength={100} className={draw ? "marker-draw" : undefined} />
      </svg>
    </span>
  );
}

/** A heading with its marked word. Punctuation right after it stays on its line. */
export function Headline({ text, word }: { text: string; word: string }) {
  const at = text.indexOf(word);
  if (at < 0) return <>{text}</>;
  const rest = text.slice(at + word.length);
  const stuck = rest.match(/^[,.;:?]+/)?.[0] ?? "";
  return (
    <>
      {text.slice(0, at)}
      <span className="whitespace-nowrap">
        <Marked>{word}</Marked>
        {stuck}
      </span>
      {rest.slice(stuck.length)}
    </>
  );
}
