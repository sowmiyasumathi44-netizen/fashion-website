"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, ShoppingBag, Search, User } from "lucide-react"

const navLinks = [
  { name: "Collections", href: "#collections" },
  { name: "New Arrivals", href: "#new-arrivals" },
  { name: "Atelier", href: "#atelier" },
  { name: "About", href: "#about" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-background/90 backdrop-blur-xl border-b border-border" : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-foreground hover:text-primary transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Left Navigation - Desktop */}
          <div className="hidden md:flex items-center gap-6 flex-1">
            {navLinks.slice(0, 2).map((link, index) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.3 }}
              >
                <Link
                  href={link.href}
                  className="text-xs uppercase tracking-[0.15em] text-muted-foreground hover:text-primary transition-colors duration-300 whitespace-nowrap"
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Logo - Center */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-shrink-0 px-4 md:px-8"
          >
            <Link href="/" className="block text-center">
              <h1 className="text-2xl md:text-3xl font-semibold tracking-[0.3em] neon-text-pink">
                NOIR
              </h1>
              <p className="text-[10px] tracking-[0.5em] text-muted-foreground mt-0.5">
                COUTURE
              </p>
            </Link>
          </motion.div>

          {/* Right Navigation - Desktop */}
          <div className="hidden md:flex items-center gap-6 flex-1 justify-end">
            {navLinks.slice(2).map((link, index) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.5 }}
              >
                <Link
                  href={link.href}
                  className="text-xs uppercase tracking-[0.15em] text-muted-foreground hover:text-primary transition-colors duration-300 whitespace-nowrap"
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Right Icons */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="flex items-center gap-3 ml-4 md:ml-6"
          >
            <button 
              className="text-foreground hover:text-primary transition-colors hidden md:block"
              aria-label="Search"
            >
              <Search size={18} />
            </button>
            <button 
              className="text-foreground hover:text-primary transition-colors hidden md:block"
              aria-label="Account"
            >
              <User size={18} />
            </button>
            <button 
              className="text-foreground hover:text-primary transition-colors relative"
              aria-label="Shopping bag"
            >
              <ShoppingBag size={18} />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary text-primary-foreground text-[10px] rounded-full flex items-center justify-center">
                3
              </span>
            </button>
          </motion.div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden mt-6 pb-6 border-t border-border pt-6"
            >
              <div className="flex flex-col gap-4">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="text-lg tracking-[0.15em] text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  )
}
