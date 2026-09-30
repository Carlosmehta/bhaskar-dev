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
  "w-full bg-transparent border-b border-green-800/60 py-1.5 font-terminal text-lg text-green-400 placeholder:text-green-700 outline-none focus:border-green-400 transition-colors";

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
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 px-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg rounded-2xl border-4 border-[#2a2420] bg-[#1a1714] p-3 shadow-2xl"
      >
        {/* Bezel top notch */}
        <div className="mx-auto mb-2 h-3 w-20 rounded-b-lg bg-[#2a2420]" />

        {/* Screen */}
        <div className="rounded-lg border border-black/60 bg-[#0b0e0b] p-5 md:p-8">
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute right-6 top-6 font-terminal text-2xl text-green-500 hover:text-green-300"
          >
            ×
          </button>

          {/* Header: logo + scrabble tiles */}
          <div className="mb-6 flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/sun.webp" alt="" className="h-10 w-10 md:h-12 md:w-12" />
            <div className="flex gap-1">
              {letters.map((l, i) => (
                <span
                  key={i}
                  style={{ transform: `rotate(${l.rotate}deg)` }}
                  className={`flex h-8 w-8 items-center justify-center rounded-sm text-lg font-bold text-black shadow ${
                    l.tile === "yellow" ? "bg-amber-400" : "bg-white"
                  }`}
                >
                  {l.char}
                </span>
              ))}
            </div>
          </div>

          {status === "form" || status === "sending" || status === "error" ? (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input
                type="checkbox"
                name="botcheck"
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />
              <label className="font-terminal text-lg text-green-400">
                NAME:
                <input name="name" required className={fieldClass} />
              </label>
              <label className="font-terminal text-lg text-green-400">
                E-MAIL:
                <input
                  name="email"
                  type="email"
                  required
                  className={fieldClass}
                />
              </label>
              <label className="font-terminal text-lg text-green-400">
                PHONE:
                <input name="phone" className={fieldClass} />
              </label>
              <label className="font-terminal text-lg text-green-400">
                MESSAGE:
                <textarea
                  name="message"
                  required
                  rows={3}
                  className={fieldClass}
                />
              </label>

              <hr className="mt-2 border-t-2 border-blue-500" />

              <button
                type="submit"
                disabled={status === "sending"}
                className="mt-2 self-start font-terminal text-lg text-green-400 hover:text-green-200 disabled:opacity-50"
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
            <div>
              <hr className="mb-4 border-t-2 border-blue-500" />
              <pre className="font-terminal text-lg leading-relaxed text-green-400">
                {outputLines.slice(0, visibleLines).join("\n")}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
