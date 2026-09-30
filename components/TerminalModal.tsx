"use client";

import { useEffect, useState } from "react";

const EMAIL = "you@example.com";
const STATION = "BHASKAR TERMINAL";
const TERMINAL_ID = "CONTACT-01";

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
  "w-full bg-transparent border-b border-green-800/60 py-1 font-terminal text-base md:text-lg text-green-400 crt-glow placeholder:text-green-800 outline-none focus:border-green-400 transition-colors";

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
  const [clock, setClock] = useState("");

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
    if (!open) return;
    const tick = () => setClock(new Date().toLocaleTimeString("en-GB"));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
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
      {/* Monitor photo fills the entire viewport */}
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

        {/* Screen content, positioned over the green screen area of the photo.
            Measured from your image: adjust these percentages if they drift. */}
        <div
          className="crt-screen crt-flicker absolute overflow-y-auto"
          style={{
            top: "18%",
            left: "25%",
            right: "21%",
            bottom: "27%",
            padding: "2% 3%",
          }}
        >
          <div className="flex items-start justify-between font-terminal text-green-400 crt-glow">
            <div>
              <p className="text-sm md:text-base">{STATION}</p>
              <p className="text-[10px] md:text-xs text-green-600">
                TERMINAL: {TERMINAL_ID}
              </p>
            </div>
            <div className="text-right">
              <p className="text-[10px] md:text-xs text-green-600">
                USER: GUEST
              </p>
              <p className="text-[10px] md:text-xs text-green-600">{clock}</p>
            </div>
          </div>

          <div className="my-1.5 border-t border-green-900" />

          <div className="mb-2 flex items-center gap-1.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/sun.webp" alt="" className="h-4 w-4 md:h-5 md:w-5" />
            <div className="flex gap-0.5">
              {letters.map((l, i) => (
                <span
                  key={i}
                  style={{ transform: `rotate(${l.rotate}deg)` }}
                  className={`flex h-3.5 w-3.5 md:h-4 md:w-4 items-center justify-center rounded-sm text-[8px] md:text-[10px] font-bold text-black shadow ${
                    l.tile === "yellow" ? "bg-amber-400" : "bg-white"
                  }`}
                >
                  {l.char}
                </span>
              ))}
            </div>
          </div>

          {status === "form" || status === "sending" || status === "error" ? (
            <form onSubmit={handleSubmit} className="flex flex-col gap-2">
              <input
                type="checkbox"
                name="botcheck"
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />
              <label className="font-terminal text-xs md:text-sm text-green-400 crt-glow">
                NAME:
                <input name="name" required className={fieldClass} />
              </label>
              <label className="font-terminal text-xs md:text-sm text-green-400 crt-glow">
                E-MAIL:
                <input
                  name="email"
                  type="email"
                  required
                  className={fieldClass}
                />
              </label>
              <label className="font-terminal text-xs md:text-sm text-green-400 crt-glow">
                PHONE:
                <input name="phone" className={fieldClass} />
              </label>
              <label className="font-terminal text-xs md:text-sm text-green-400 crt-glow">
                MESSAGE:
                <textarea
                  name="message"
                  required
                  rows={2}
                  className={fieldClass}
                />
              </label>

              <hr className="border-t-2 border-blue-500" />

              <button
                type="submit"
                disabled={status === "sending"}
                className="self-start font-terminal text-xs md:text-sm text-green-400 crt-glow hover:text-green-200 disabled:opacity-50"
              >
                {status === "sending" ? "TRANSMITTING..." : "[ SUBMIT ]"}
              </button>

              {status === "error" && (
                <p className="font-terminal text-[10px] text-red-500">
                  TRANSMISSION FAILED — email {EMAIL} directly.
                </p>
              )}
            </form>
          ) : (
            <div>
              <hr className="mb-2 border-t-2 border-blue-500" />
              <pre className="font-terminal text-xs md:text-sm leading-relaxed text-green-400 crt-glow whitespace-pre-wrap">
                {outputLines.slice(0, visibleLines).join("\n")}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
