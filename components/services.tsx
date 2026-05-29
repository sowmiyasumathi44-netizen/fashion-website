"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Sparkles, Clock, Award, Scissors } from "lucide-react"

const services = [
  {
    icon: Scissors,
    title: "Bespoke Tailoring",
    description: "Every piece is meticulously crafted to your exact measurements and personal style preferences.",
    accent: "pink",
  },
  {
    icon: Clock,
    title: "Priority Appointments",
    description: "Skip the wait with exclusive access to our master tailors and style consultants.",
    accent: "cyan",
  },
  {
    icon: Sparkles,
    title: "Custom Embellishments",
    description: "Hand-sewn crystals, pearls, and precious stones to make your piece truly one-of-a-kind.",
    accent: "gold",
  },
  {
    icon: Award,
    title: "VIP Events Access",
    description: "Exclusive invitations to fashion shows, trunk shows, and private collection previews.",
    accent: "pink",
  },
]

const accentStyles = {
  pink: "text-primary group-hover:neon-text-pink",
  cyan: "text-accent group-hover:neon-text-cyan",
  gold: "text-neon-gold group-hover:neon-text-gold",
}

const borderStyles = {
  pink: "hover:neon-border-pink",
  cyan: "hover:neon-border-cyan",
  gold: "hover:neon-border-gold",
}

export function Services() {
  return (
    <section className="py-24 md:py-32 bg-secondary/20 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative aspect-square overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1558171813-4c088753af8f?w=800&h=800&fit=crop"
                alt="Luxury fashion atelier"
                fill
                className="object-cover"
              />
              
              {/* Decorative frame */}
              <div className="absolute inset-4 border border-primary/30" />
              
              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="absolute -bottom-6 -right-6 bg-card border border-border p-6 shadow-2xl"
              >
                <p className="text-4xl font-light neon-text-gold">25+</p>
                <p className="text-xs tracking-[0.2em] text-muted-foreground uppercase mt-1">
                  Years of Excellence
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <p className="text-sm tracking-[0.4em] text-primary mb-4 uppercase">
              Exclusive Services
            </p>
            <h2 className="text-4xl md:text-5xl font-light text-foreground mb-6 leading-tight">
              Elevated <span className="italic font-semibold neon-text-pink">Experience</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-12 leading-relaxed">
              Beyond fashion, we offer an unparalleled journey into luxury. 
              Our dedicated team ensures every moment with NOIR COUTURE is exceptional.
            </p>

            {/* Services grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {services.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`group p-6 bg-card border border-border transition-all duration-500 ${borderStyles[service.accent as keyof typeof borderStyles]}`}
                >
                  <service.icon 
                    className={`w-8 h-8 mb-4 transition-all duration-300 ${accentStyles[service.accent as keyof typeof accentStyles]}`} 
                  />
                  <h3 className="text-lg font-medium text-foreground mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {service.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
