"use client"

import { motion } from "framer-motion"
import { Heart, ShoppingBag } from "lucide-react"
import Image from "next/image"
import { useState } from "react"

const products = [
  {
    id: 1,
    name: "Celestial Evening Gown",
    price: 4850,
    originalPrice: 5200,
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&h=800&fit=crop",
    tag: "New",
    tagColor: "pink",
  },
  {
    id: 2,
    name: "Obsidian Silk Dress",
    price: 2890,
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&h=800&fit=crop",
    tag: "Bestseller",
    tagColor: "cyan",
  },
  {
    id: 3,
    name: "Moonlit Satin Gown",
    price: 3650,
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&h=800&fit=crop",
    tag: "Limited",
    tagColor: "gold",
  },
  {
    id: 4,
    name: "Velvet Dreams Ensemble",
    price: 4200,
    originalPrice: 4800,
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&h=800&fit=crop",
    tag: "Sale",
    tagColor: "pink",
  },
  {
    id: 5,
    name: "Ethereal Lace Gown",
    price: 5100,
    image: "https://images.unsplash.com/photo-1562137369-1a1a0bc66744?w=600&h=800&fit=crop",
    tag: "New",
    tagColor: "cyan",
  },
  {
    id: 6,
    name: "Noir Couture Dress",
    price: 3890,
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&h=800&fit=crop",
    tag: "Exclusive",
    tagColor: "gold",
  },
]

const tagColors = {
  pink: "bg-primary/20 text-primary border-primary/30",
  cyan: "bg-accent/20 text-accent border-accent/30",
  gold: "bg-neon-gold/20 text-neon-gold border-neon-gold/30",
}

export function NewArrivals() {
  const [likedProducts, setLikedProducts] = useState<number[]>([])

  const toggleLike = (id: number) => {
    setLikedProducts(prev => 
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    )
  }

  return (
    <section id="new-arrivals" className="py-24 md:py-32 bg-secondary/30 relative overflow-hidden">
      {/* Background elements */}
      <motion.div
        animate={{
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-primary/5 blur-3xl"
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-16"
        >
          <div>
            <p className="text-sm tracking-[0.4em] text-accent mb-4 uppercase">
              Fresh From The Atelier
            </p>
            <h2 className="text-4xl md:text-6xl font-light text-foreground">
              New <span className="italic font-semibold neon-text-cyan">Arrivals</span>
            </h2>
          </div>
          <p className="text-muted-foreground mt-4 md:mt-0 max-w-md text-right hidden md:block">
            Discover our latest masterpieces, each one crafted with passion and precision
          </p>
        </motion.div>

        {/* Products grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative overflow-hidden bg-card border border-border transition-all duration-500 hover:border-primary/50">
                {/* Image container */}
                <div className="aspect-[3/4] relative overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {/* Tag */}
                  <div className={`absolute top-4 left-4 px-3 py-1 text-xs tracking-[0.15em] uppercase border ${tagColors[product.tagColor as keyof typeof tagColors]}`}>
                    {product.tag}
                  </div>

                  {/* Action buttons */}
                  <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => toggleLike(product.id)}
                      className={`w-10 h-10 flex items-center justify-center bg-background/80 backdrop-blur-sm border border-border transition-colors ${
                        likedProducts.includes(product.id) ? 'text-primary' : 'text-foreground hover:text-primary'
                      }`}
                      aria-label="Add to wishlist"
                    >
                      <Heart size={18} fill={likedProducts.includes(product.id) ? "currentColor" : "none"} />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-10 h-10 flex items-center justify-center bg-background/80 backdrop-blur-sm border border-border text-foreground hover:text-accent transition-colors"
                      aria-label="Add to bag"
                    >
                      <ShoppingBag size={18} />
                    </motion.button>
                  </div>

                  {/* Quick add overlay */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <button className="w-full py-3 bg-primary text-primary-foreground text-sm tracking-[0.15em] uppercase hover:bg-primary/90 transition-colors">
                      Quick Add
                    </button>
                  </motion.div>
                </div>

                {/* Product info */}
                <div className="p-6">
                  <h3 className="text-lg font-medium text-foreground mb-2 group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-3">
                    <span className="text-lg neon-text-gold font-semibold">
                      ${product.price.toLocaleString()}
                    </span>
                    {product.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through">
                        ${product.originalPrice.toLocaleString()}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
