'use client'

import { motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useState } from 'react'

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 80)
  })

  const navItems = [
    { label: 'Philosophy', href: '#philosophy' },
    { label: 'Thesis', href: '#thesis' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Team', href: '#team' },
    { label: 'Blog', href: '#blog' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-out-expo ${
          isScrolled
            ? 'bg-ivory/90 backdrop-blur-xl'
            : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
      >
        <nav className="flex items-center justify-between px-page-x py-5 md:py-6">
          {/* Logo */}
          <a href="#" className="relative z-50">
            <span className="font-display text-xl md:text-2xl tracking-editorial text-ink-950">
              Inuka
            </span>
            <span className="font-display text-xl md:text-2xl tracking-editorial text-pearl ml-1">
              Capital
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-label tracking-wide-editorial uppercase text-steel hover:text-ink-950 transition-colors duration-500"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <a
            href="#contact"
            className="hidden md:block text-label tracking-wide-editorial uppercase text-ink-950 border border-ink-950 px-6 py-3 hover:bg-ink-950 hover:text-ivory transition-all duration-500"
          >
            Get in Touch
          </a>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden relative z-50 w-8 h-8 flex flex-col justify-center items-center"
            aria-label="Toggle menu"
          >
            <span
              className={`block w-6 h-[1.5px] bg-ink-950 transition-all duration-500 ease-out-expo ${
                menuOpen ? 'rotate-45 translate-y-[3px]' : '-translate-y-[3px]'
              }`}
            />
            <span
              className={`block w-6 h-[1.5px] bg-ink-950 transition-all duration-500 ease-out-expo ${
                menuOpen ? '-rotate-45 -translate-y-[3px]' : 'translate-y-[3px]'
              }`}
            />
          </button>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <motion.div
        className="fixed inset-0 z-40 bg-ivory flex flex-col justify-center items-center gap-8 md:hidden"
        initial={{ opacity: 0, pointerEvents: 'none' }}
        animate={{
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? 'auto' : 'none',
        }}
        transition={{ duration: 0.5 }}
      >
        {navItems.map((item, i) => (
          <motion.a
            key={item.label}
            href={item.href}
            onClick={() => setMenuOpen(false)}
            className="font-display text-4xl tracking-editorial text-ink-950"
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: menuOpen ? 1 : 0,
              y: menuOpen ? 0 : 20,
            }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            {item.label}
          </motion.a>
        ))}
      </motion.div>
    </>
  )
}
