"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

export function VideoSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="video" className="px-4 pb-16 scroll-mt-24">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-3xl mx-auto"
      >
        <div className="rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900 shadow-2xl shadow-black/50">
          <video
            className="w-full h-auto block"
            src="/video/carlos-intro.mp4"
            poster="/video/carlos-intro-poster.jpg"
            controls
            playsInline
          />
        </div>

        <p className="mt-8 text-center text-lg sm:text-xl font-bold italic text-red-500">
          👉🏻 AGENDA TU LLAMADA GRATUITA AHORA 👈🏻
        </p>
      </motion.div>
    </section>
  )
}
