"use client"

import { motion } from "framer-motion"
import { Play } from "lucide-react"
import Image from "next/image"

const features = [
  {
    number: "01",
    title: "Bespoke Craftsmanship",
    description: "Each garment is meticulously handcrafted by master artisans with decades of experience.",
  },
  {
    number: "02",
    title: "Premium Materials",
    description: "We source only the finest silks, velvets, and fabrics from renowned mills worldwide.",
  },
  {
    number: "03",
    title: "Personal Consultation",
    description: "Our style experts guide you through creating your perfect look, tailored to your vision.",
  },
]

export function Atelier() {
  return (
    <section id="atelier" className="py-24 md:py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-sm tracking-[0.4em] text-neon-gold mb-4 uppercase">
              The Art of Creation
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-foreground mb-8 leading-tight">
              Inside Our <br />
              <span className="italic font-semibold neon-text-gold">Atelier</span>
            </h2>
            
            <p className="text-lg text-muted-foreground mb-12 leading-relaxed">
              Step into our world where dreams become fabric and visions transform into 
              wearable art. Our atelier is a sanctuary of creativity, where traditional 
              techniques meet contemporary design.
            </p>

            {/* Features */}
            <div className="space-y-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex gap-6 group"
                >
                  <span className="text-4xl font-light text-primary/30 group-hover:text-primary transition-colors">
                    {feature.number}
                  </span>
                  <div>
                    <h3 className="text-xl font-medium text-foreground mb-2 group-hover:neon-text-pink transition-all">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right image/video area */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden border border-border neon-border-gold">
              <Image
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=1000&fit=crop"
                alt="Fashion designer working in atelier"
                fill
                className="object-cover"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
              
              {/* Play button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full border-2 border-foreground/50 flex items-center justify-center backdrop-blur-sm bg-background/20 hover:border-primary hover:bg-primary/20 transition-all duration-300 group"
                aria-label="Watch atelier video"
              >
                <Play size={28} className="text-foreground ml-1 group-hover:text-primary transition-colors" />
              </motion.button>

              {/* Stats */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { value: "25+", label: "Years" },
                    { value: "500+", label: "Designs" },
                    { value: "50+", label: "Artisans" },
                  ].map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className="text-center"
                    >
                      <p className="text-2xl md:text-3xl font-semibold neon-text-cyan">
                        {stat.value}
                      </p>
                      <p className="text-xs tracking-[0.2em] text-muted-foreground uppercase mt-1">
                        {stat.label}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-full h-full border border-primary/20 -z-10" />
            <div className="absolute -bottom-4 -left-4 w-full h-full border border-accent/20 -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
