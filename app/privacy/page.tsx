import type { Metadata } from "next";
import { Markdown, readContent } from "@/lib/markdown";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy" } };

export default function Page() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
      <Markdown source={readContent("privacy")} />
    </article>
  );
}
