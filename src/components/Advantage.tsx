'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function Advantage() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const advantages = [
    {
      title: 'Operator DNA',
      description:
        'Five companies founded. Two exits. We don\'t just write checks — we\'ve been in your seat.',
    },
    {
      title: 'India-Native',
      description:
        'Deep understanding of Indian market dynamics, regulatory landscape, and consumer behavior.',
    },
    {
      title: '0 to 1 Partners',
      description:
        'We work closely with founders to de-risk their business and navigate the earliest, hardest stages.',
    },
    {
      title: 'Institutional Backing',
      description:
        'Backed by leading institutions, venture funds, family offices, and strategic individuals.',
    },
  ]

  return (
    <section
      ref={ref}
      className="relative py-section px-page-x bg-cream overflow-hidden"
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
            04 — Strategic Advantage
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left: headline */}
          <div>
            <motion.h2
              className="font-display text-headline-1 tracking-editorial text-ink-950 max-w-[10ch] mb-8"
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              Built different.
            </motion.h2>
            <motion.p
              className="text-body-lg text-silver max-w-[35ch] leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              We&apos;re not observers. We&apos;re builders who invest. Every advantage
              we offer comes from lived experience.
            </motion.p>
          </div>

          {/* Right: cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {advantages.map((adv, i) => (
              <motion.div
                key={adv.title}
                className="group"
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.8,
                  delay: 0.5 + i * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <div className="border-t border-ink-950/10 pt-6 pb-2">
                  <h3 className="font-display text-title tracking-editorial text-ink-950 mb-3">
                    {adv.title}
                  </h3>
                  <p className="text-body text-silver leading-relaxed text-sm">
                    {adv.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
