'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function Footer() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <footer
      ref={ref}
      className="relative py-16 md:py-20 px-page-x bg-ink-950 text-ivory overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-12">
          {/* Logo and tagline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="font-display text-3xl md:text-4xl tracking-editorial text-ivory">
              Inuka
            </span>
            <span className="font-display text-3xl md:text-4xl tracking-editorial text-pearl ml-2">
              Capital
            </span>
            <p className="text-body text-pearl mt-4 max-w-[30ch]">
              Operator-led venture capital for India&apos;s next generation.
            </p>
          </motion.div>

          {/* Links */}
          <motion.div
            className="flex flex-col md:flex-row gap-8 md:gap-16"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {[
              { label: 'Pitch', href: 'mailto:pitch@inuka.vc' },
              { label: 'Contact', href: 'mailto:hello@inuka.vc' },
              { label: 'Blog', href: 'https://www.inuka.vc/Building-Luck-23cf6610ce8080f8aeebf5bff52fd84c' },
              { label: 'Cap Table', href: 'https://docs.google.com/spreadsheets/d/1zHYWm8ZB5YjMg5eHn3vIr4IkXjEQRymiMdElR2TaJjE/edit?usp=sharing' },
              { label: 'Twitter', href: 'https://x.com/gshewakr' },
              { label: 'LinkedIn', href: 'https://www.linkedin.com/in/gshewakr' },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-label tracking-wide-editorial uppercase text-pearl hover:text-ivory transition-colors duration-500"
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        </div>

        {/* Bottom bar */}
        <motion.div
          className="mt-16 pt-8 border-t border-ivory/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <span className="text-label tracking-wide-editorial uppercase text-pearl/60">
            &copy; 2024 Inuka Capital. All rights reserved.
          </span>
          <span className="text-label tracking-wide-editorial uppercase text-pearl/60">
            India
          </span>
        </motion.div>
      </div>
    </footer>
  )
}
