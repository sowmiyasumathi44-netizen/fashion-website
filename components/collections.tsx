"use client"

import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import Image from "next/image"

const collections = [
  {
    id: 1,
    name: "Midnight Velvet",
    description: "Luxurious evening gowns",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&h=1000&fit=crop",
    accent: "pink",
  },
  {
    id: 2,
    name: "Aurora Silk",
    description: "Ethereal bridal collection",
    image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=800&h=1000&fit=crop",
    accent: "cyan",
  },
  {
    id: 3,
    name: "Noir Elegance",
    description: "Classic black ensembles",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&h=1000&fit=crop",
    accent: "gold",
  },
  {
    id: 4,
    name: "Golden Hour",
    description: "Cocktail couture",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&h=1000&fit=crop",
    accent: "pink",
  },
]

const accentClasses = {
  pink: "neon-border-pink hover:shadow-[0_0_40px_oklch(0.75_0.25_330_/_0.3)]",
  cyan: "neon-border-cyan hover:shadow-[0_0_40px_oklch(0.7_0.2_180_/_0.3)]",
  gold: "neon-border-gold hover:shadow-[0_0_40px_oklch(0.8_0.15_85_/_0.3)]",
}

const textAccentClasses = {
  pink: "neon-text-pink",
  cyan: "neon-text-cyan",
  gold: "neon-text-gold",
}

export function Collections() {
  return (
    <section id="collections" className="py-24 md:py-32 bg-background relative">
      {/* Background accent */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="container mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm tracking-[0.4em] text-primary mb-4 uppercase">
            Our Collections
          </p>
          <h2 className="text-4xl md:text-6xl font-light text-foreground">
            Curated <span className="italic font-semibold neon-text-pink">Excellence</span>
          </h2>
        </motion.div>

        {/* Collections grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {collections.map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div
                className={`relative overflow-hidden border border-border transition-all duration-500 ${accentClasses[collection.accent as keyof typeof accentClasses]}`}
              >
                <div className="aspect-[3/4] relative overflow-hidden">
                  <Image
                    src={collection.image}
                    alt={collection.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                  
                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-xs tracking-[0.3em] text-muted-foreground mb-2 uppercase">
                      {collection.description}
                    </p>
                    <h3 className={`text-2xl font-semibold ${textAccentClasses[collection.accent as keyof typeof textAccentClasses]}`}>
                      {collection.name}
                    </h3>
                  </div>

                  {/* Hover arrow */}
                  <motion.div
                    initial={{ opacity: 0, x: -20, y: 20 }}
                    whileHover={{ opacity: 1, x: 0, y: 0 }}
                    className="absolute top-4 right-4 w-10 h-10 border border-foreground/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <ArrowUpRight size={18} className="text-foreground" />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View all button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-3 text-sm tracking-[0.2em] text-muted-foreground hover:text-primary transition-colors uppercase"
          >
            View All Collections
            <ArrowUpRight size={16} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
