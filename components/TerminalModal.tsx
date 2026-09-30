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
  "w-full bg-transparent border-b border-green-800/60 py-2 font-terminal text-xl text-green-400 crt-glow placeholder:text-green-800 outline-none focus:border-green-400 transition-colors";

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
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 px-4 py-8"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl h-[85vh] rounded-2xl border-[6px] border-[#2a2420] bg-[#1a1714] p-3 shadow-2xl"
      >
        <div className="mx-auto mb-2 h-3 w-24 rounded-b-lg bg-[#2a2420]" />

        <div className="crt-screen crt-flicker h-[calc(100%-20px)] overflow-y-auto rounded-lg border border-black/60 bg-[#060906] px-6 py-6 md:px-12 md:py-10">
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute right-8 top-6 z-30 font-terminal text-2xl text-green-500 crt-glow hover:text-green-300"
          >
            X
          </button>

          {/* Station header */}
          <div className="flex items-start justify-between font-terminal text-green-400 crt-glow">
            <div>
              <p className="text-lg md:text-xl">{STATION}</p>
              <p className="text-sm md:text-base text-green-600">
                TERMINAL: {TERMINAL_ID}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm md:text-base text-green-600">USER: GUEST</p>
              <p className="text-sm md:text-base text-green-600">{clock}</p>
            </div>
          </div>

          <div className="my-4 border-t border-green-900" />

          <p className="mb-6 font-terminal text-sm md:text-base text-green-600">
            --- CONTACT FORM ---
          </p>

          {/* Logo + name tiles */}
          <div className="mb-8 flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/sun.webp" alt="" className="h-9 w-9 md:h-11 md:w-11" />
            <div className="flex gap-1">
              {letters.map((l, i) => (
                <span
                  key={i}
                  style={{ transform: `rotate(${l.rotate}deg)` }}
                  className={`flex h-7 w-7 md:h-8 md:w-8 items-center justify-center rounded-sm text-base md:text-lg font-bold text-black shadow ${
                    l.tile === "yellow" ? "bg-amber-400" : "bg-white"
                  }`}
                >
                  {l.char}
                </span>
              ))}
            </div>
          </div>

          {status === "form" || status === "sending" || status === "error" ? (
            <form onSubmit={handleSubmit} className="flex max-w-xl flex-col gap-6">
              <input
                type="checkbox"
                name="botcheck"
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />
              <label className="font-terminal text-xl text-green-400 crt-glow">
                NAME:
                <input name="name" required className={fieldClass} />
              </label>
              <label className="font-terminal text-xl text-green-400 crt-glow">
                E-MAIL:
                <input
                  name="email"
                  type="email"
                  required
                  className={fieldClass}
                />
              </label>
              <label className="font-terminal text-xl text-green-400 crt-glow">
                PHONE:
                <input name="phone" className={fieldClass} />
              </label>
              <label className="font-terminal text-xl text-green-400 crt-glow">
                MESSAGE:
                <textarea
                  name="message"
                  required
                  rows={4}
                  className={fieldClass}
                />
              </label>

              <hr className="mt-2 border-t-2 border-blue-500" />

              <button
                type="submit"
                disabled={status === "sending"}
                className="mt-2 self-start font-terminal text-xl text-green-400 crt-glow hover:text-green-200 disabled:opacity-50"
              >
                {status === "sending" ? "TRANSMITTING..." : "[ SUBMIT ]"}
              </button>

              {status === "error" && (
                <p className="font-terminal text-red-500">
                  TRANSMISSION FAILED — email {EMAIL} directly.
                </p>
              )}
            </form>
          ) : (
            <div className="max-w-xl">
              <hr className="mb-5 border-t-2 border-blue-500" />
              <pre className="font-terminal text-xl leading-relaxed text-green-400 crt-glow whitespace-pre-wrap">
                {outputLines.slice(0, visibleLines).join("\n")}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
