import type { Metadata } from "next";
import { Markdown, readContent } from "@/lib/markdown";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "Terms of Use",
  "The terms for using Romy, the teleprompter app for iPhone, and romy.video: plans, free trials, cancelling, and what the app's writing help can get wrong.",
  "/terms",
);

export default function Page() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
      <Markdown source={readContent("terms")} />
    </article>
  );
}
