import { readFileSync } from "node:fs";
import path from "node:path";
import type { ReactNode } from "react";

/** The page's Markdown from content/, read at build time. */
export function readContent(name: string): string {
  return readFileSync(path.join(process.cwd(), "content", `${name}.md`), "utf8");
}

/** [words](address) and bare web addresses become links (other sites open in a new tab), as do emails; **bold** is bold. */
function inline(text: string, key: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)|(\*\*[^*]+\*\*)|([\w.+-]+@[\w-]+(?:\.[\w-]+)+)|((?:https?:\/\/)?(?:[\w-]+\.)+(?:com|app|org|net|video)(?:\/[\w./-]*)?)/g;
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    const at = match.index ?? 0;
    if (at > last) parts.push(text.slice(last, at));
    const [whole, words, address, bold, email, url] = match;
    if (words && address) {
      const own = address.includes("romy.video");
      parts.push(
        <a key={`${key}-${at}`} href={address} className="font-bold text-ink underline decoration-pop decoration-2 underline-offset-2"
           {...(own ? {} : { target: "_blank", rel: "noopener noreferrer" })}>{words}</a>,
      );
    } else if (bold) parts.push(<strong key={`${key}-${at}`} className="font-bold text-ink">{bold.slice(2, -2)}</strong>);
    else if (email) parts.push(<a key={`${key}-${at}`} href={`mailto:${email}`} className="font-bold text-ink underline decoration-pop decoration-2 underline-offset-2">{email}</a>);
    else if (url) {
      const href = url.startsWith("http") ? url : `https://${url}`;
      const own = href.includes("romy.video");
      parts.push(
        <a key={`${key}-${at}`} href={href} className="font-bold text-ink underline decoration-pop decoration-2 underline-offset-2"
           {...(own ? {} : { target: "_blank", rel: "noopener noreferrer" })}>{url.replace(/[.,]$/, "")}</a>,
      );
    }
    last = at + whole.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

/** A small Markdown renderer for the legal and support pages: headings, paragraphs, lists, bold, links. */
export function Markdown({ source }: { source: string }) {
  const blocks = source.trim().split(/\n\s*\n/);
  return (
    <div className="space-y-5 text-[17px] leading-relaxed font-medium text-muted">
      {blocks.map((block, i) => {
        const key = `b${i}`;
        if (block.startsWith("# ")) {
          return <h1 key={key} className="text-[2.6rem] leading-tight font-extrabold tracking-[-0.035em] text-balance text-ink sm:text-5xl">{block.slice(2)}</h1>;
        }
        if (block.startsWith("## ")) {
          return <h2 key={key} className="pt-4 text-2xl font-extrabold tracking-tight text-ink">{block.slice(3)}</h2>;
        }
        const lines = block.split("\n");
        if (lines.every((line) => line.startsWith("- "))) {
          return (
            <ul key={key} className="list-disc space-y-2 pl-6 marker:text-pop">
              {lines.map((line, j) => <li key={j}>{inline(line.slice(2), `${key}-${j}`)}</li>)}
            </ul>
          );
        }
        return (
          <p key={key}>
            {lines.map((line, j) => (
              <span key={j}>{j > 0 && <br />}{inline(line, `${key}-${j}`)}</span>
            ))}
          </p>
        );
      })}
    </div>
  );
}
