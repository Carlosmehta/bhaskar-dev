"use client";

import { motion } from "framer-motion";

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
        <nav className="glass flex items-center justify-between rounded-full px-5 py-3">

          {/* Logo */}

          <a
            href="#home"
            className="text-sm font-semibold tracking-[0.2em]"
          >
            BHASKAR<span className="text-white/30">.</span>
          </a>

          {/* Navigation */}

          <div className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-xs uppercase tracking-[0.15em] text-white/50 transition-colors duration-300 hover:text-white"
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Status */}

          <div className="flex items-center gap-2 text-xs text-white/40">
            <span className="h-2 w-2 rounded-full bg-green-400" />
            Available
          </div>

        </nav>
      </div>
    </motion.header>
  );
}
