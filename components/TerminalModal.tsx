"use client";

import { useEffect, useState } from "react";

const EMAIL = "you@example.com";

const letters: { char: string; tile: "white" | "yellow"; rotate: number }[] = [
  { char: "B", tile: "white", rotate: -4 },
  { char: "H", tile: "white", rotate: 3 },
  { char: "A", tile: "yellow", rotate: -2 },
  { char: "S", tile: "white", rotate: 5 },
  { char: "K", tile: "white", rotate: -3 },
  { char: "A", tile: "yellow", rotate: 2 },
  { char: "R", tile: "yellow", rotate: -5 },
];

const fieldClass =
  "flex-1 bg-transparent border-none font-terminal text-[clamp(14px,1.6vw,20px)] text-green-400 crt-glow placeholder:text-green-800 outline-none";

type Status = "form" | "sending" | "done" | "error";

const outputLines = [
  "NAME .......... OK",
  "E-MAIL ........ OK",
  "MESSAGE ....... RECEIVED",
  "",
  "Your message has been securely transmitted.",
  "We'll be in touch.",
];

export default function TerminalModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [status, setStatus] = useState<Status>("form");
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    if (!open) {
      setStatus("form");
      setVisibleLines(0);
    }
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (status !== "done") return;
    if (visibleLines >= outputLines.length) return;
    const t = setTimeout(() => setVisibleLines((v) => v + 1), 350);
    return () => clearTimeout(t);
  }, [status, visibleLines]);

  if (!open) return null;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    data.append("access_key", process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "");
    data.append("subject", "New message from portfolio terminal");

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const json = await res.json();
      if (json.success) {
        setStatus("done");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-black">
      <div className="relative h-full w-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/monitor.png"
          alt=""
          className="absolute inset-0 h-full w-full object-cover pointer-events-none select-none"
        />

        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-[6%] top-[3%] z-30 font-terminal text-3xl text-green-500 crt-glow hover:text-green-300"
        >
          X
        </button>

        {/* Screen content, positioned over the green screen area of the photo */}
        <div
          className="crt-screen crt-flicker absolute overflow-y-auto"
          style={{
            top: "18%",
            left: "25%",
            right: "21%",
            bottom: "27%",
            padding: "3% 4%",
          }}
        >
          {/* Logo + name tiles, large like the reference */}
          <div className="mb-[6%] flex items-center gap-[2%]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/sun.webp"
              alt=""
              className="w-[12%] max-w-[64px] min-w-[28px]"
            />
            <div className="flex gap-[0.4vw]">
              {letters.map((l, i) => (
                <span
                  key={i}
                  style={{ transform: `rotate(${l.rotate}deg)` }}
                  className={`flex items-center justify-center rounded-sm font-bold text-black shadow ${
                    l.tile === "yellow" ? "bg-amber-400" : "bg-white"
                  }`}
                  style-width="true"
                >
                  <span
                    style={{ transform: `rotate(${l.rotate}deg)` }}
                    className="flex h-[clamp(20px,4vw,48px)] w-[clamp(20px,4vw,48px)] items-center justify-center text-[clamp(11px,2vw,26px)]"
                  >
                    {l.char}
                  </span>
                </span>
              ))}
            </div>
          </div>

          {status === "form" || status === "sending" || status === "error" ? (
            <form onSubmit={handleSubmit} className="flex flex-col gap-[4%]">
              <input
                type="checkbox"
                name="botcheck"
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />
              <div className="flex items-baseline gap-2 font-terminal text-[clamp(14px,1.8vw,22px)] text-green-400 crt-glow">
                <span className="shrink-0">NAME&nbsp;&nbsp;:</span>
                <input name="name" required className={fieldClass} />
              </div>
              <div className="flex items-baseline gap-2 font-terminal text-[clamp(14px,1.8vw,22px)] text-green-400 crt-glow">
                <span className="shrink-0">E-MAIL :</span>
                <input
                  name="email"
                  type="email"
                  required
                  className={fieldClass}
                />
              </div>
              <div className="flex items-baseline gap-2 font-terminal text-[clamp(14px,1.8vw,22px)] text-green-400 crt-glow">
                <span className="shrink-0">PHONE&nbsp;:</span>
                <input name="phone" className={fieldClass} />
              </div>
              <div className="flex items-baseline gap-2 font-terminal text-[clamp(14px,1.8vw,22px)] text-green-400 crt-glow">
                <span className="shrink-0">MESSAGE :</span>
                <input name="message" required className={fieldClass} />
              </div>

              <hr className="mt-[2%] border-t-2 border-blue-500" />

              <button
                type="submit"
                disabled={status === "sending"}
                className="mt-[4%] self-start font-terminal text-[clamp(13px,1.6vw,18px)] text-green-400 crt-glow hover:text-green-200 disabled:opacity-50"
              >
                {status === "sending" ? "TRANSMITTING..." : "[ SUBMIT ]"}
              </button>

              {status === "error" && (
                <p className="font-terminal text-xs text-red-500">
                  TRANSMISSION FAILED — email {EMAIL} directly.
                </p>
              )}
            </form>
          ) : (
            <div>
              <hr className="mb-[3%] border-t-2 border-blue-500" />
              <pre className="font-terminal text-[clamp(13px,1.6vw,20px)] leading-relaxed text-green-400 crt-glow whitespace-pre-wrap">
                {outputLines.slice(0, visibleLines).join("\n")}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
