import type { Metadata } from "next";
import { Markdown, readContent } from "@/lib/markdown";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "Support",
  "Help with Romy, the teleprompter app for iPhone and Mac: answers to common questions, plans and refunds, and how to reach a person by email.",
  "/support",
);

export default function Page() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
      <Markdown source={readContent("support")} />
    </article>
  );
}
