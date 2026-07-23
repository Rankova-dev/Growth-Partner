import { SmoothScroll } from "@/components/smooth-scroll"
import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { VideoSection } from "@/components/video-section"
import { CalendlyWidget } from "@/components/calendly-widget"
import { BrandStrip } from "@/components/brand-strip"
import { BioSection } from "@/components/bio-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <SmoothScroll>
      <main className="min-h-screen bg-zinc-950">
        <Navbar />
        <Hero />
        <VideoSection />
        <CalendlyWidget />
        <BrandStrip />
        <BioSection />
        <Footer />
      </main>
    </SmoothScroll>
  )
}
