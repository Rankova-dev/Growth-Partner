"use client"

import { motion } from "framer-motion"

const navItems = [
  { label: "Video", href: "#video" },
  { label: "Agendar llamada", href: "#calendly" },
  { label: "Sobre mí", href: "#bio" },
]

export function Navbar() {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-2xl"
    >
      <nav className="relative flex items-center px-3 py-2 rounded-full bg-zinc-900/50 backdrop-blur-md border border-zinc-800">
        <a href="#top" className="flex items-center shrink-0">
          <div className="w-9 h-9 rounded-lg bg-white flex items-center justify-center overflow-hidden">
            <img src="/images/logo-gpp.png" alt="GPProfit" className="w-7 h-7 object-contain" />
          </div>
        </a>

        <div className="flex-1 flex items-center justify-center gap-1 sm:gap-2">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="px-2.5 sm:px-4 py-2 text-xs sm:text-sm font-medium text-zinc-300 hover:text-white transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </motion.header>
  )
}
