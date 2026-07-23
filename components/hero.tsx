"use client"

import { motion } from "framer-motion"

const textRevealVariants = {
  hidden: { y: "100%" },
  visible: (i: number) => ({
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
      delay: i * 0.1,
    },
  }),
}

export function Hero() {
  return (
    <section id="top" className="relative flex flex-col items-center justify-center px-4 pt-32 pb-16 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-red-950/30 via-zinc-950 to-zinc-950 pointer-events-none" />

      {/* Subtle radial glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-red-900/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h1
          className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6 leading-tight"
          style={{ fontFamily: "var(--font-instrument-sans)" }}
        >
          <span className="block overflow-hidden">
            <motion.span
              className="block"
              variants={textRevealVariants}
              initial="hidden"
              animate="visible"
              custom={0}
            >
              LA FÓRMULA <span className="text-red-500">GARANTIZADA</span> PARA ESCALAR TU MARCA DE{" "}
              <span className="text-red-500">SALUD Y BIENESTAR</span>
            </motion.span>
          </span>
          <span className="block overflow-hidden mt-2">
            <motion.span
              className="block"
              variants={textRevealVariants}
              initial="hidden"
              animate="visible"
              custom={1}
            >
              PERSONAL A 7 CIFRAS EN 2026.
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-sm sm:text-base font-semibold uppercase tracking-wide text-zinc-300 max-w-2xl mx-auto"
        >
          <span className="text-red-500">SIN DEPENDER</span> DE AGENCIAS O INFLUENCERS.
        </motion.p>
      </div>
    </section>
  )
}
