"use client"

import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { useState } from "react"
import { ArrowUpRight, X } from "lucide-react"

const lookbookItems = [
  {
    id: 1,
    title: "Midnight Muse",
    category: "Evening Collection",
    image: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=800&h=1000&fit=crop",
    description: "A symphony of silk and starlight, designed for the woman who commands attention.",
  },
  {
    id: 2,
    title: "Golden Reverie",
    category: "Bridal Collection",
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&h=1000&fit=crop",
    description: "Ethereal beauty meets timeless romance in this stunning bridal masterpiece.",
  },
  {
    id: 3,
    title: "Velvet Noir",
    category: "Cocktail Collection",
    image: "https://images.unsplash.com/photo-1617019114583-affb34d1b3cd?w=800&h=1000&fit=crop",
    description: "Bold sophistication wrapped in luxurious velvet for unforgettable evenings.",
  },
]

export function Lookbook() {
  const [selectedItem, setSelectedItem] = useState<typeof lookbookItems[0] | null>(null)

  return (
    <section className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Section header */}
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm tracking-[0.4em] text-accent mb-4 uppercase">
            Seasonal Inspiration
          </p>
          <h2 className="text-4xl md:text-6xl font-light text-foreground">
            The <span className="italic font-semibold neon-text-cyan">Lookbook</span>
          </h2>
        </motion.div>

        {/* Lookbook grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {lookbookItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group cursor-pointer"
              onClick={() => setSelectedItem(item)}
            >
              <div className="relative aspect-[3/4] overflow-hidden border border-border hover:neon-border-cyan transition-all duration-500">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
                
                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-xs tracking-[0.3em] text-muted-foreground mb-2 uppercase">
                    {item.category}
                  </p>
                  <div className="flex items-end justify-between">
                    <h3 className="text-2xl font-semibold text-foreground group-hover:neon-text-cyan transition-all">
                      {item.title}
                    </h3>
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      whileHover={{ opacity: 1, x: 0 }}
                      className="w-10 h-10 border border-foreground/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    >
                      <ArrowUpRight size={18} className="text-foreground" />
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/90 backdrop-blur-xl"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-4xl w-full bg-card border border-border overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 border border-border flex items-center justify-center text-foreground hover:border-primary hover:text-primary transition-colors"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>

              <div className="grid md:grid-cols-2">
                <div className="relative aspect-[3/4]">
                  <Image
                    src={selectedItem.image}
                    alt={selectedItem.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <p className="text-xs tracking-[0.3em] text-primary mb-4 uppercase">
                    {selectedItem.category}
                  </p>
                  <h3 className="text-3xl md:text-4xl font-light text-foreground mb-6">
                    {selectedItem.title}
                  </h3>
                  <p className="text-muted-foreground mb-8 leading-relaxed">
                    {selectedItem.description}
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="self-start px-8 py-4 bg-primary text-primary-foreground text-sm tracking-[0.2em] uppercase font-medium hover:bg-primary/90 transition-colors"
                  >
                    View Collection
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
