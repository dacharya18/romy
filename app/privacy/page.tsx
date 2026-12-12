import type { Metadata } from "next";
import { Markdown, readContent } from "@/lib/markdown";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "Privacy Policy",
  "Romy keeps your scripts, videos and recordings on your iPhone. The app has no account and no analytics. Here is what the app and romy.video handle.",
  "/privacy",
);

export default function Page() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
      <Markdown source={readContent("privacy")} />
    </article>
  );
}
