"use client";

import { useState } from "react";
import TerminalModal from "./TerminalModal";

export default function GetInTouch() {
  const [open, setOpen] = useState(false);

  return (
    <section className="relative w-full bg-white">
      <div className="relative w-full h-[45vh] md:h-[60vh] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/touch.jpg"
          alt="Reaching out"
          className="absolute inset-0 h-full w-full object-cover grayscale contrast-125"
        />

        <button
          onClick={() => setOpen((prev) => !prev)}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 rounded-full bg-black px-6 py-3 text-sm md:text-base font-medium text-white shadow-xl hover:scale-105 transition-transform whitespace-nowrap"
        >
          {open ? "Close" : "Get in Touch"}
          <span aria-hidden>{open ? "×" : "↗"}</span>
        </button>
      </div>

      <TerminalModal open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
