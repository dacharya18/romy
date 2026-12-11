import type { Metadata } from "next";
import { Markdown, readContent } from "@/lib/markdown";

export const metadata: Metadata = { title: "Terms of Use", alternates: { canonical: "/terms" } };

export default function Page() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
      <Markdown source={readContent("terms")} />
    </article>
  );
}
