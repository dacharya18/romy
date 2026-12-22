"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";

/** "Get notified when Romy is available on Windows" (owner, 22 Dec 2026, never "if enough people ask"; nothing says it's
 *  being built until it is): one email, one button. On a Windows PC it's what the Mac page
 *  opens with, in place of a download that can't run there; everywhere else it waits behind a small link at the
 *  bottom (`WindowsLater`), so it never competes with Download for Mac.
 *  Cloudflare's bot check loads only when someone starts to type, so the page stays fast and nobody else is checked. */

type Turnstile = {
  render: (box: HTMLElement, options: Record<string, unknown>) => string;
  reset: (id: string) => void;
  remove: (id: string) => void;
};
declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

/** Public, as every Turnstile site key is. A test key takes its place on this computer (.env.local). */
const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "0x4AAAAAAG7v4Fop5jsAVr8b";

let loading: Promise<Turnstile> | null = null;
function loadTurnstile(): Promise<Turnstile> {
  loading ??= new Promise<Turnstile>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error("Turnstile didn't start")));
    script.onerror = () => {
      // Tried again the next time it's needed.
      loading = null;
      script.remove();
      reject(new Error("Turnstile didn't load"));
    };
    document.head.append(script);
  });
  return loading;
}

const problems: Record<string, string> = {
  email: "That email doesn't look right. Check it and try again.",
  bot: "The bot check didn't go through. Try again.",
  busy: "Too many tries. Wait a minute, then try again.",
  down: "That didn't save. Try again in a few minutes, or email romy@novarasolutions.app.",
};

export function WindowsForm({ main = false, focus = false }: { main?: boolean; focus?: boolean }) {
  const id = useId();
  const field = useRef<HTMLInputElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);
  const starting = useRef<Promise<void> | null>(null);
  const token = useRef("");
  const waiting = useRef<{ done: (token: string) => void; failed: () => void } | null>(null);
  const [state, setState] = useState<"ready" | "sending" | "sent">("ready");
  const [problem, setProblem] = useState("");
  const [needsTick, setNeedsTick] = useState(false);

  useEffect(() => {
    if (focus) field.current?.focus();
  }, [focus]);
  useEffect(
    () => () => {
      if (widget.current) window.turnstile?.remove(widget.current);
    },
    [],
  );

  /** Puts the bot check in the page. It shows itself only when Cloudflare wants a tick from the person. */
  const start = () => {
    starting.current ??= loadTurnstile()
      .then((turnstile) => {
        if (!box.current || widget.current) return;
        widget.current = turnstile.render(box.current, {
          sitekey: siteKey,
          action: "windows",
          theme: "dark",
          size: "flexible",
          appearance: "interaction-only",
          callback: (value: string) => {
            setNeedsTick(false);
            token.current = value;
            waiting.current?.done(value);
          },
          "expired-callback": () => (token.current = ""),
          "before-interactive-callback": () => setNeedsTick(true),
          "error-callback": () => {
            waiting.current?.failed();
            return true;
          },
        });
      })
      .catch(() => {
        starting.current = null;
        waiting.current?.failed();
      });
  };

  const human = () =>
    new Promise<string>((resolve, reject) => {
      if (token.current) return resolve(token.current);
      waiting.current = { done: resolve, failed: () => reject(new Error("bot check")) };
      start();
    }).finally(() => (waiting.current = null));

  const send = async (event: FormEvent) => {
    event.preventDefault();
    if (state === "sending") return;
    const email = field.current?.value.trim() ?? "";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/.test(email)) {
      setProblem(problems.email);
      field.current?.focus();
      return;
    }
    setProblem("");
    setState("sending");
    let status = "bot";
    try {
      const value = await human();
      status = "down";
      const response = await fetch("/api/windows", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, token: value }),
      });
      status = ((await response.json()) as { status: string }).status;
    } catch {
      // Said below: the check didn't pass, or the site couldn't be reached.
    }
    if (status === "ok") {
      setState("sent");
      return;
    }
    // A token works once: the next try gets a new one.
    token.current = "";
    if (widget.current) window.turnstile?.reset(widget.current);
    setProblem(problems[status] ?? problems.down);
    setState("ready");
  };

  if (state === "sent") {
    return (
      <p role="status" className="mx-auto max-w-[560px] rounded-2xl border border-white/10 bg-[#17171A] px-5 py-5 text-center text-balance text-[18px] leading-relaxed font-semibold text-white">
        You&rsquo;re on the list. We&rsquo;ll email you when Romy is available on Windows.
      </p>
    );
  }

  return (
    <form onSubmit={send} noValidate className="mx-auto max-w-[620px] text-center">
      <label htmlFor={id} className={`block leading-relaxed text-balance ${main ? "text-[19px] font-bold text-white" : "text-[17px] text-[#D8D1CA]"}`}>
        Get notified when Romy is available on Windows.
      </label>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <input
          ref={field}
          id={id}
          type="email"
          name="email"
          autoComplete="email"
          inputMode="email"
          maxLength={254}
          placeholder="Your email"
          aria-invalid={problem === problems.email}
          aria-describedby={`${id}-note`}
          onFocus={start}
          className={`w-full min-w-0 flex-1 rounded-2xl border border-white/20 bg-[#17171A] px-5 text-[17px] text-white placeholder:text-[#A9A29B] ${main ? "min-h-16" : "min-h-13"}`}
        />
        <button
          type="submit"
          aria-disabled={state === "sending"}
          className={`inline-flex shrink-0 cursor-pointer items-center justify-center rounded-2xl font-bold whitespace-nowrap transition-colors duration-150 motion-reduce:transition-none ${
            main ? "min-h-16 bg-[#F1F0EC] px-9 text-[18px] text-[#141414] hover:bg-white" : "min-h-13 border border-white/20 px-8 bg-[#17171A] text-[17px] text-white hover:bg-[#242428]"
          }`}
        >
          {state === "sending" ? "Sending…" : "Notify me"}
        </button>
      </div>
      {/* Empty unless Cloudflare wants a tick. */}
      <div ref={box} className={needsTick ? "mx-auto mt-3 max-w-[340px]" : ""} />
      <p id={`${id}-note`} role="status" className={`mt-3 text-[15px] leading-relaxed ${problem ? "font-semibold text-[#FFB4A0]" : "text-[#A9A29B]"}`}>
        {problem || (needsTick ? "Tick the box, then it sends by itself." : "One email, nothing else.")}
      </p>
    </form>
  );
}

/** The quiet way in, at the bottom of the Mac page: a link that opens the form. The question about Windows points here
 *  with #windows. */
export function WindowsLater() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const look = () => {
      if (window.location.hash === "#windows") setOpen(true);
    };
    look();
    window.addEventListener("hashchange", look);
    return () => window.removeEventListener("hashchange", look);
  }, []);
  return (
    <div id="windows" className="mx-auto max-w-3xl scroll-mt-24 px-4 pt-6 text-center">
      {open ? (
        <WindowsForm focus />
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex min-h-11 cursor-pointer items-center text-[16px] font-semibold text-[#BDB6AF] underline decoration-white/30 underline-offset-4 hover:text-white"
        >
          On Windows? Get notified when Romy is available
        </button>
      )}
    </div>
  );
}
