"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

export function BioSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="bio" className="py-16 px-4 border-t border-zinc-800 scroll-mt-24">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-5xl mx-auto grid sm:grid-cols-2 gap-10 items-center"
      >
        <div className="rounded-2xl overflow-hidden border border-zinc-800">
          <img src="/images/carlos-photo.jpg" alt="Carlos, Director del equipo GPProfit" className="w-full h-auto object-cover" />
        </div>

        <div>
          <h2 className="text-red-500 font-bold uppercase tracking-wide mb-6">Te cuento un poco más sobre mi.</h2>
          <div className="space-y-4 text-zinc-300 leading-relaxed">
            <p>Soy Carlos, Director del equipo GPProfit.</p>
            <p>Trabajo con emprendedores como tú que quieran mejorar sus ingresos.</p>
            <p>Implementamos sistemas de venta digital (email, ads, embudo y tracking)</p>
            <p>Nos enfocamos en una sola cosa, generar crecimiento real y medible.</p>
          </div>
          <a
            href="https://calendly.com/carlosfernandez-gpprofit/llamada-de-demo-eva"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-8 text-lg font-bold italic text-red-500 hover:text-red-400 transition-colors"
          >
            👉🏻 AGENDA TU LLAMADA AQUÍ 👈🏻
          </a>
        </div>
      </motion.div>
    </section>
  )
}
