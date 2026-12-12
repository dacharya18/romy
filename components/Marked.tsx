
/** Words with a hand-drawn peach line under them, like the app's headings. `draw` makes the
 *  line draw itself in (used when the hero's words change). `after` is punctuation that follows the
 *  words, kept on their line. */
export function Marked({ children, draw = false, after = "" }: { children: string; draw?: boolean; after?: string }) {
  return (
    <span className="relative inline whitespace-nowrap">
      {children}
      {/* The bold font leaves a wide gap before a full stop or comma: pulled in a little. */}
      {after && <span className="ml-[-0.08em]">{after}</span>}
      <svg aria-hidden="true" viewBox="0 0 100 16" preserveAspectRatio="none"
           className="pointer-events-none absolute -bottom-[0.14em] left-[-3%] h-[0.26em] w-[106%] overflow-visible">
        <path d="M3 11 C 30 15, 65 8, 97 5" fill="none" stroke="#E8A27C" strokeOpacity="0.9" strokeWidth="5"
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
      <Marked after={stuck}>{word}</Marked>
      {rest.slice(stuck.length)}
    </>
  );
}
