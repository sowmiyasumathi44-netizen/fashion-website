"use client"

import { motion } from "framer-motion"
import Image from "next/image"

const marqueeItems = [
  "HAUTE COUTURE",
  "✦",
  "BESPOKE DESIGN",
  "✦",
  "LUXURY FASHION",
  "✦",
  "TIMELESS ELEGANCE",
  "✦",
  "ARTISAN CRAFTED",
  "✦",
  "EXCLUSIVE COLLECTIONS",
  "✦",
]

const brandsWorkedWith = [
  "VOGUE",
  "ELLE",
  "HARPER'S BAZAAR",
  "GLAMOUR",
  "W MAGAZINE",
  "VANITY FAIR",
]

export function Marquee() {
  return (
    <div className="py-8 bg-card border-y border-border overflow-hidden">
      <motion.div
        animate={{ x: [0, -1920] }}
        transition={{
          x: {
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          },
        }}
        className="flex whitespace-nowrap"
      >
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex items-center">
            {marqueeItems.map((item, index) => (
              <span
                key={`${i}-${index}`}
                className={`mx-8 text-2xl md:text-3xl font-light tracking-[0.2em] ${
                  item === "✦" ? "text-primary" : "text-foreground"
                }`}
              >
                {item}
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  )
}

export function FeaturedIn() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-6">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-xs tracking-[0.4em] text-muted-foreground uppercase mb-10"
        >
          As Featured In
        </motion.p>
        
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          {brandsWorkedWith.map((brand, index) => (
            <motion.span
              key={brand}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-xl md:text-2xl font-light tracking-[0.3em] text-muted-foreground hover:text-foreground transition-colors cursor-default"
            >
              {brand}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  )
}

export function FullWidthImage() {
  return (
    <section className="relative h-[60vh] md:h-[80vh] overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1558171813-4c088753af8f?w=1920&h=1080&fit=crop"
        alt="Fashion editorial"
        fill
        className="object-cover"
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/50 to-transparent" />
      
      {/* Content */}
      <div className="absolute inset-0 flex items-center">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-xl"
          >
            <p className="text-sm tracking-[0.4em] text-primary mb-4 uppercase">
              Spring/Summer 2026
            </p>
            <h2 className="text-4xl md:text-6xl font-light text-foreground mb-6 leading-tight">
              The Art of <br />
              <span className="italic font-semibold neon-text-gold">Transformation</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Our latest collection explores the metamorphosis of identity through fashion, 
              where every garment tells a story of becoming.
            </p>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-10 py-4 bg-primary text-primary-foreground text-sm tracking-[0.2em] uppercase font-medium hover:bg-primary/90 transition-colors neon-border-pink border"
            >
              Discover the Collection
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
