'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function Thesis() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const pillars = [
    {
      number: '01',
      title: 'Product-Led Growth',
      description:
        'We focus on companies that rely on product DNA and product mechanics to build competitive advantage — teams that build, not just sell.',
    },
    {
      number: '02',
      title: 'Digitization of India',
      description:
        'We believe companies enabling higher efficiency in India will create massive value for their stakeholders over the next decade.',
    },
    {
      number: '03',
      title: 'Operator Advantage',
      description:
        'Having built and exited companies ourselves, we help founders de-risk their business and navigate from 0 to 1 and beyond.',
    },
    {
      number: '04',
      title: 'First Institutional Capital',
      description:
        'We write $150K–$500K checks, usually in a company\'s first institutional round. We build original conviction and have led financing rounds in many investments.',
    },
  ]

  return (
    <section
      id="thesis"
      ref={ref}
      className="relative py-section px-page-x bg-ivory overflow-hidden"
    >
      {/* Decorative element */}
      <motion.div
        className="absolute top-0 right-0 w-[40vw] h-[40vw] rounded-full opacity-[0.03]"
        style={{ background: 'radial-gradient(circle, #c9a96e, transparent 70%)' }}
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
      />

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
            02 — Investment Thesis
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.h2
          className="font-display text-headline-1 tracking-editorial text-ink-950 max-w-[12ch] mb-20"
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          Backing India&apos;s digital future.
        </motion.h2>

        {/* Three pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.number}
              className="group relative"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: 0.4 + i * 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <div className="border-t border-ink-950/10 pt-8">
                <span className="text-label tracking-wide-editorial uppercase text-pearl mb-6 block">
                  {pillar.number}
                </span>
                <h3 className="font-display text-title tracking-editorial text-ink-950 mb-4">
                  {pillar.title}
                </h3>
                <p className="text-body text-silver leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quote */}
        <motion.blockquote
          className="mt-24 max-w-4xl"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="w-16 h-[1px] bg-gold mb-8" />
          <p className="font-display text-headline-3 tracking-editorial text-ink-950 italic leading-snug">
            &ldquo;We are excited about the digitization of Indian businesses and believe the companies
            enabling higher efficiency will create massive amounts of value.&rdquo;
          </p>
        </motion.blockquote>
      </div>
    </section>
  )
}
