/** Words with a yellow highlighter swipe behind them, as in Bright pop. `after` is punctuation that
 *  follows the words, kept on their line. */
export function Marked({ children, after = "" }: { children: string; after?: string }) {
  return (
    <span className="whitespace-nowrap">
      <span className="box-decoration-clone bg-[linear-gradient(transparent_52%,var(--color-sun)_52%,var(--color-sun)_94%,transparent_94%)] px-[0.06em]">
        {children}
      </span>
      {after}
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

/** A tilted sticker: words on a colour, with or without a black edge. */
export function Sticker({ children, edged = false, className = "" }: { children: string; edged?: boolean; className?: string }) {
  return (
    <span className={`inline-block px-3.5 py-1.5 text-[15px] font-extrabold text-ink ${edged ? "rounded-[14px] border-2 border-ink" : "rounded-full"} ${className}`}>
      {children}
    </span>
  );
}
