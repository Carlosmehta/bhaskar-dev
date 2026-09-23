"use client";

import { motion } from "framer-motion";

const navItems = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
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
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">

        {/* Logo */}
        <a
          href="/"
          className="group relative text-sm font-semibold tracking-[0.2em]"
        >
          BHASKAR
          <span className="text-white/30">.</span>

          <span className="absolute -bottom-2 left-0 h-px w-0 bg-white transition-all duration-500 group-hover:w-full" />
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="relative text-xs uppercase tracking-[0.2em] text-white/45 transition-colors duration-300 hover:text-white"
            >
              {item.name}

              <span className="absolute -bottom-2 left-0 h-px w-0 bg-white transition-all duration-300 hover:w-full" />
            </a>
          ))}
        </div>

        {/* Status */}
        <div className="hidden items-center gap-2 sm:flex">
          <span className="h-2 w-2 animate-pulse rounded-full bg-white" />

          <span className="text-[10px] uppercase tracking-[0.2em] text-white/40">
            Available
          </span>
        </div>

      </nav>
    </motion.header>
  );
}
