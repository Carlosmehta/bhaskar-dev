"use client";

import { motion } from "framer-motion";
import GlitchPortrait from "@/components/GlitchPortrait";
import StickyNote from "@/components/StickyNote";
import TornText from "@/components/TornText";

export default function Hero() {
  return (
    <section
      id="home"
      className="grid-background relative flex min-h-screen items-center overflow-hidden"
    >
      <GlitchPortrait />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
        className="relative z-10 mx-auto w-full max-w-[1600px] px-6 pt-32 lg:pl-[37%] lg:pr-8"
      >
        <p className="font-hand text-2xl text-white/70">Hey, I&apos;m</p>

        <h1 className="mt-4 text-[11vw] leading-none lg:text-[6.4vw]">
          <span className="sr-only">Bhaskar Mehta</span>
          <span aria-hidden="true" className="block">
          <TornText text="BHASKAR" accents={[2, 6]} />
          <TornText text="MEHTA" accents={[1, 3]} className="mt-[0.12em]" />
          </span>
        </h1>

        <p className="mt-10 max-w-2xl font-mono text-sm leading-relaxed text-white/75 [text-shadow:0_2px_12px_rgba(0,0,0,0.95)]">
          DevSecOps enthusiast <span className="text-accent">●</span> I build and
          secure cloud infrastructure, automate delivery pipelines, and keep
          systems boringly reliable.
        </p>

        <a
          href="#work"
          className="mt-10 inline-flex items-center gap-3 bg-accent px-7 py-3 font-hand text-lg text-black transition-transform duration-300 hover:-translate-y-0.5"
          style={{
            clipPath:
              "polygon(0% 8%, 40% 0%, 100% 6%, 97% 52%, 100% 94%, 46% 100%, 2% 96%, 3% 50%)",
          }}
        >
          Scroll down <span aria-hidden>↓</span>
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9, rotate: -8 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.7, delay: 0.7 }}
        className="absolute right-10 top-[22%] hidden xl:block"
      >
        <StickyNote rotate={-4}>
          Clean infrastructure is freedom — powered by automation.
        </StickyNote>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9, rotate: 8 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.7, delay: 0.9 }}
        className="absolute right-24 top-[62%] hidden xl:block"
      >
        <StickyNote rotate={3}>Build things that make the world work better.</StickyNote>
      </motion.div>
    </section>
  );
}
