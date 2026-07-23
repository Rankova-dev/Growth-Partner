"use client"

import Script from "next/script"
import { motion, useInView } from "framer-motion"
import { useRef } from "react"

const CALENDLY_URL = "https://calendly.com/urrodado-gpprofit/llamada-de-demo-1"

export function CalendlyWidget() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="calendly" className="px-4 pb-20 scroll-mt-24">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-3xl mx-auto rounded-2xl overflow-hidden border border-zinc-800 bg-white shadow-2xl shadow-black/50"
      >
        <div className="calendly-inline-widget" data-url={CALENDLY_URL} style={{ minWidth: "320px", height: "700px" }} />
      </motion.div>

      <Script src="https://assets.calendly.com/assets/external/widget.js" strategy="lazyOnload" />
    </section>
  )
}
