"use client";

import { useState } from "react";

const EMAIL = "you@example.com";

const fieldClass =
  "w-full bg-transparent border-b border-black/40 py-3 text-sm text-black placeholder:text-black/50 outline-none focus:border-black transition-colors";

const sendClass =
  "w-full rounded-full border border-black/60 py-3 text-sm font-bold uppercase tracking-widest text-black hover:bg-black hover:text-white transition-colors disabled:opacity-50";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    data.append("access_key", process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "");
    data.append("subject", "New message from portfolio");

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const json = await res.json();
      if (json.success) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id="contact"
      className="relative w-full overflow-hidden bg-[var(--color-paper)] px-6 pt-24 pb-40 md:pt-32 md:pb-48"
    >
      {/* Floating shapes */}
      <div className="absolute top-[12%] right-[8%] w-16 h-16 md:w-24 md:h-24 animate-float">
        <div className="w-full h-full rounded-2xl bg-gradient-to-br from-yellow-300 via-lime-400 to-green-500 shadow-xl shadow-lime-500/30" />
      </div>
      <div className="absolute bottom-[22%] left-[4%] w-14 h-14 md:w-20 md:h-20 animate-float-slow">
        <div className="w-full h-full rounded-full bg-gradient-to-br from-purple-400 via-fuchsia-500 to-purple-700 shadow-xl shadow-purple-500/30" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-5xl gap-16 md:grid-cols-2 md:items-center">
        {/* Left: heading + email */}
        <div>
          <h2 className="font-display text-6xl md:text-8xl leading-[0.95] uppercase text-black">
            Let&apos;s get in touch
          </h2>
          <a
            href={`mailto:${EMAIL}`}
            className="mt-8 inline-block text-lg md:text-xl text-black underline underline-offset-4"
          >
            {EMAIL}
          </a>
        </div>

        {/* Right: form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <input
            type="checkbox"
            name="botcheck"
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
          />
          <input
            name="name"
            type="text"
            required
            placeholder="Full Name"
            className={fieldClass}
          />
          <div className="grid gap-6 md:grid-cols-2">
            <input
              name="email"
              type="email"
              required
              placeholder="Email"
              className={fieldClass}
            />
            <input
              name="phone"
              type="tel"
              placeholder="Phone"
              className={fieldClass}
            />
          </div>
          <textarea
            name="message"
            required
            rows={3}
            placeholder="Message"
            className={fieldClass}
          />
          <button
            type="submit"
            disabled={status === "sending"}
            className={sendClass}
          >
            {status === "sending" ? "Sending..." : "Send"}
          </button>

          {status === "sent" && (
            <p className="text-sm text-green-700">
              Message sent. I&apos;ll get back to you soon.
            </p>
          )}
          {status === "error" && (
            <p className="text-sm text-red-700">
              Something went wrong. Please email me directly instead.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
