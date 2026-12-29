"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const navItems = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Work", href: "#work" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed left-0 top-0 z-50 w-full"
    >
      <div className="mx-auto max-w-7xl px-6 py-5">
        <nav className="grid grid-cols-[auto_1fr_auto] items-center gap-4">
          <Link href="/" aria-label="Home" className="block">
            <Image
              src="/sun.webp"
              alt="Bhaskar Mehta"
              width={729}
              height={505}
              priority
              className="h-8 w-auto"
            />
          </Link>

          <div className="order-last col-span-3 flex items-center justify-center gap-8 md:order-none md:col-span-1">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="group relative text-xs uppercase tracking-[0.2em] text-white/60 transition-colors duration-300 hover:text-white"
              >
                {item.name}

                <span className="absolute -bottom-2 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          <div className="glass flex items-center gap-2 rounded-full px-4 py-2 text-xs text-white/60">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400 motion-reduce:animate-none" />
            Available
          </div>
        </nav>
      </div>
    </motion.header>
  );
}
