import type React from "react"
import type { Metadata } from "next"
import { Inter, Instrument_Sans } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
})

export const metadata: Metadata = {
  title: "GPProfit - La fórmula garantizada para escalar tu marca de salud y bienestar",
  description:
    "La fórmula garantizada para escalar tu marca de salud y bienestar personal a 7 cifras en 2026. Sin depender de agencias o influencers.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="dark">
      <body className={`${inter.variable} ${instrumentSans.variable} font-sans antialiased`}>
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  )
}
