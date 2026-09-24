"use client";

import { motion } from "framer-motion";

const firstName = "BHASKAR".split("");
const lastName = "MEHTA".split("");

type Scrap = {
  color: string;
  rotate: number;
};

const firstNameScraps: Scrap[] = [
  { color: "bg-[#f2f0e9] text-black", rotate: -3 },
  { color: "bg-black text-[#f2f0e9]", rotate: 2 },
  { color: "bg-[#f5c518] text-black", rotate: -1 },
  { color: "bg-[#f2f0e9] text-black", rotate: 3 },
  { color: "bg-black text-[#f2f0e9]", rotate: -2 },
  { color: "bg-[#f2f0e9] text-black", rotate: 1 },
  { color: "bg-[#f5c518] text-black", rotate: -3 },
];

const lastNameScraps: Scrap[] = [
  { color: "bg-black text-[#f2f0e9]", rotate: 3 },
  { color: "bg-[#f2f0e9] text-black", rotate: -2 },
  { color: "bg-[#f5c518] text-black", rotate: 1 },
  { color: "bg-[#f2f0e9] text-black", rotate: -3 },
  { color: "bg-black text-[#f2f0e9]", rotate: 2 },
];

type LetterProps = {
  char: string;
  scrap: Scrap;
  index: number;
};

function Letter({ char, scrap, index }: LetterProps) {
  return (
    <motion.span
      initial={{ y: 40, opacity: 0, rotate: 0 }}
      animate={{ y: 0, opacity: 1, rotate: scrap.rotate }}
      transition={{
        delay: 0.15 + index * 0.05,
        duration: 0.5,
        ease: "easeOut",
      }}
      whileHover={{ y: -8, rotate: scrap.rotate * 1.8 }}
      className={`paper-scrap font-display relative inline-block px-[0.12em] pb-[0.06em] text-[clamp(3rem,13vw,10rem)] leading-[0.82] ${scrap.color}`}
    >
      {char}
    </motion.span>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="grid-background relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-28 pb-20"
    >
      <div className="relative w-full max-w-5xl">
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="font-hand mb-4 text-lg text-white/50 sm:text-xl"
        >
          Hey, I&apos;m
        </motion.p>

        <div className="flex flex-wrap items-end gap-x-1 gap-y-3">
          {firstName.map((char, index) => (
            <Letter
              key={`first-${index}`}
              char={char}
              index={index}
              scrap={firstNameScraps[index]}
            />
          ))}
        </div>

        <div className="mt-3 flex flex-wrap items-end gap-x-1 gap-y-3 sm:ml-[8%]">
          {lastName.map((char, index) => (
            <Letter
              key={`last-${index}`}
              char={char}
              index={firstName.length + index}
              scrap={lastNameScraps[index]}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center"
        >
          <p className="max-w-md text-sm leading-relaxed text-white/55">
            DevSecOps engineer — I build and secure cloud infrastructure,
            automate delivery pipelines, and keep systems boringly reliable.
          </p>

          <a
            href="#projects"
            className="tape font-hand relative self-start bg-[#f5c518] px-6 py-2 text-lg text-black"
          >
            See my work
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, rotate: 0, scale: 0.9 }}
          animate={{ opacity: 1, rotate: 6, scale: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="sticky-note font-hand absolute -top-16 right-0 hidden w-44 p-4 text-base leading-snug text-black lg:block"
        >
          Cloud, Kubernetes &amp; pipelines — secured by default.
        </motion.div>

        <motion.div
          initial={{ opacity: 0, rotate: 0, scale: 0.9 }}
          animate={{ opacity: 1, rotate: -5, scale: 1 }}
          transition={{ delay: 1.15, duration: 0.5 }}
          className="sticky-note font-hand absolute bottom-0 right-4 hidden w-44 p-4 text-base leading-snug text-black lg:block"
        >
          Shift left. Ship fast. Sleep well.
        </motion.div>
      </div>
    </section>
  );
}
