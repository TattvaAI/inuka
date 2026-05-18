'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="contact"
      ref={ref}
      className="relative py-section px-page-x bg-warm overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section label */}
        <motion.div
          className="flex items-center gap-4 mb-20"
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="w-12 h-[1px] bg-ink-950" />
          <span className="text-label tracking-wide-editorial uppercase text-steel">
            06 — Contact
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left */}
          <div>
            <motion.h2
              className="font-display text-headline-1 tracking-editorial text-ink-950 max-w-[10ch] mb-8"
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              Let&apos;s build together.
            </motion.h2>
            <motion.p
              className="text-body-lg text-silver max-w-[35ch] leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              We&apos;re always looking for exceptional founders building the future
              of India. If that&apos;s you, we&apos;d love to hear from you.
            </motion.p>
          </div>

          {/* Right: contact info */}
          <div className="flex flex-col justify-end gap-12">
            {[
              { label: 'Pitch Us', value: 'pitch@inuka.vc', href: 'mailto:pitch@inuka.vc' },
              { label: 'General', value: 'hello@inuka.vc', href: 'mailto:hello@inuka.vc' },
            ].map((contact, i) => (
              <motion.div
                key={contact.label}
                className="border-t border-ink-950/10 pt-8"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.8,
                  delay: 0.6 + i * 0.15,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <span className="text-label tracking-wide-editorial uppercase text-pearl block mb-3">
                  {contact.label}
                </span>
                <a
                  href={contact.href}
                  className="font-display text-headline-3 tracking-editorial text-ink-950 hover:text-gold transition-colors duration-500"
                >
                  {contact.value}
                </a>
              </motion.div>
            ))}

            {/* Social */}
            <motion.div
              className="flex gap-6"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 1, delay: 1 }}
            >
              <span className="text-label tracking-wide-editorial uppercase text-pearl">
                Follow us
              </span>
              <div className="flex gap-4">
                {['Twitter', 'LinkedIn'].map((platform) => (
                  <a
                    key={platform}
                    href="#"
                    className="text-label tracking-wide-editorial uppercase text-steel hover:text-ink-950 transition-colors duration-500"
                  >
                    {platform}
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
