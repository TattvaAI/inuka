'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function Philosophy() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="philosophy"
      ref={ref}
      className="relative py-section px-page-x bg-ink-950 text-ivory overflow-hidden"
    >
      {/* Large background text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none">
        <span className="font-display text-[clamp(8rem,25vw,20rem)] tracking-editorial text-ivory/[0.02] whitespace-nowrap">
          INUKA
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section label */}
        <motion.div
          className="flex items-center gap-4 mb-20"
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="w-12 h-[1px] bg-gold" />
          <span className="text-label tracking-wide-editorial uppercase text-gold">
            01 — Philosophy
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Main quote */}
          <div className="lg:col-span-7">
            <motion.h2
              className="font-display text-headline-2 tracking-editorial text-ivory leading-[1.1] mb-8"
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              We are operators who became investors.
            </motion.h2>
            <motion.p
              className="text-body-lg text-pearl max-w-[45ch] leading-relaxed mb-6"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              Between us, we&apos;ve founded five companies and achieved two cash exits to private equity.
              We understand the founder journey because we&apos;ve lived it — five times over.
            </motion.p>
            <motion.p
              className="text-body text-pearl/70 max-w-[45ch] leading-relaxed"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              We believe teams and companies that bring product DNA to their challenges and rely on
              product mechanics to build competitive advantage will outperform those that don&apos;t.
            </motion.p>
          </div>

          {/* Stats */}
          <div className="lg:col-span-5 flex flex-col justify-end gap-12">
            {[
              { number: '$10M', label: 'Fund I — Fully Subscribed' },
              { number: '5', label: 'Companies Founded' },
              { number: '2', label: 'Cash Exits to PE' },
              { number: '11', label: 'Portfolio Companies' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                className="border-t border-ivory/10 pt-6"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.8,
                  delay: 0.6 + i * 0.15,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <span className="font-display text-6xl md:text-7xl tracking-editorial text-gold">
                  {stat.number}
                </span>
                <p className="text-label tracking-wide-editorial uppercase text-pearl mt-2">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
