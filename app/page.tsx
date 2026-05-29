import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Marquee, FeaturedIn, FullWidthImage } from "@/components/decorative-sections"
import { Collections } from "@/components/collections"
import { NewArrivals } from "@/components/new-arrivals"
import { Lookbook } from "@/components/lookbook"
import { Atelier } from "@/components/atelier"
import { Services } from "@/components/services"
import { Testimonials } from "@/components/testimonials"
import { InstagramFeed, Newsletter, Footer } from "@/components/footer-sections"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Marquee />
      <FeaturedIn />
      <Collections />
      <NewArrivals />
      <Lookbook />
      <FullWidthImage />
      <Atelier />
      <Services />
      <Testimonials />
      <InstagramFeed />
      <Newsletter />
      <Footer />
    </main>
  )
}
