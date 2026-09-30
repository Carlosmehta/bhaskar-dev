import Link from "next/link";

export default function GetInTouch() {
  return (
    <section className="relative w-full bg-white py-24 md:py-32">
      <div className="relative mx-auto max-w-5xl px-6">
        {/*
          Replace the src below with your own image
          (place the file in /public, e.g. /public/hands.jpg)
        */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/hands.jpg"
          alt="Reaching out"
          className="w-full h-auto grayscale contrast-125"
        />

        <Link
          href="#contact"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 rounded-full bg-black px-6 py-3 text-sm md:text-base font-medium text-white shadow-xl hover:scale-105 transition-transform"
        >
          Get in Touch
          <span aria-hidden>↗</span>
        </Link>
      </div>
    </section>
  );
}
