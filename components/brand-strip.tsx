"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

export function BrandStrip() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="py-8 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10"
      >
        <p className="text-sm uppercase tracking-wider font-semibold text-zinc-500 italic">
          Respaldados por marcas como :
        </p>
        <div className="rounded-xl border border-zinc-800 bg-black px-8 py-4">
          <img src="/images/brands-strip.jpg" alt="agefit" className="h-8 w-auto object-contain" />
        </div>
      </motion.div>
    </section>
  )
}
