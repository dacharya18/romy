import type { Metadata } from "next";
import { Markdown, readContent } from "@/lib/markdown";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "Romy for Mac Help",
  "How to use Romy on a Mac: your script under the camera, what to do if it isn't following your voice, shortcuts, screen sharing and your license.",
  "/mac/help",
);

/** Opened by the Mac app's Help menu and Settings ("Romy for Mac Help", AppInfo.macHelpURL). */
export default function Page() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
      <Markdown source={readContent("mac-help")} />
    </article>
  );
}
