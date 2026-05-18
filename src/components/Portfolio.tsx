'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const portfolioCompanies = [
  { name: 'Exotel', category: 'Communication' },
  { name: 'Tonbo', category: 'Imaging' },
  { name: 'Navya', category: 'Healthcare' },
  { name: 'Animall', category: 'Agriculture' },
  { name: 'Navgati', category: 'Education' },
  { name: 'Yulu', category: 'Mobility' },
]

export default function Portfolio() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="portfolio"
      ref={ref}
      className="relative py-section bg-ink-950 text-ivory overflow-hidden"
    >
      {/* Large background text */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none">
        <motion.div
          className="whitespace-nowrap"
          animate={{ x: [0, -1000] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        >
          <span className="font-display text-[clamp(6rem,15vw,14rem)] tracking-editorial text-ivory/[0.02]">
            PORTFOLIO&nbsp;&nbsp;PORTFOLIO&nbsp;&nbsp;PORTFOLIO&nbsp;&nbsp;PORTFOLIO&nbsp;&nbsp;PORTFOLIO&nbsp;&nbsp;
          </span>
        </motion.div>
      </div>

      <div className="relative z-10">
        {/* Section label */}
        <motion.div
          className="flex items-center gap-4 mb-20 px-page-x"
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="w-12 h-[1px] bg-gold" />
          <span className="text-label tracking-wide-editorial uppercase text-gold">
            03 — Portfolio
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h2
          className="font-display text-headline-1 tracking-editorial text-ivory max-w-[14ch] mb-16 px-page-x"
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          Founders we believe in.
        </motion.h2>

        {/* Portfolio grid */}
        <div className="px-page-x">
          {portfolioCompanies.map((company, i) => (
            <motion.div
              key={company.name}
              className="group border-t border-ivory/10 last:border-b"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: 0.4 + i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <div className="flex items-center justify-between py-6 md:py-8 group-hover:translate-x-2 transition-transform duration-500 ease-out-expo">
                <div className="flex items-center gap-6 md:gap-12">
                  <span className="text-label tracking-wide-editorial uppercase text-pearl w-8">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-display text-headline-3 tracking-editorial text-ivory">
                    {company.name}
                  </h3>
                </div>
                <div className="flex items-center gap-6">
                  <span className="text-label tracking-wide-editorial uppercase text-pearl hidden md:block">
                    {company.category}
                  </span>
                  <svg
                    className="w-5 h-5 text-pearl group-hover:text-gold transition-colors duration-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
                    />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer note */}
        <motion.div
          className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mt-12 px-page-x"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.2 }}
        >
          <p className="text-label tracking-wide-editorial uppercase text-pearl">
            & 11 other portfolio companies — 17 total investments
          </p>
          <a
            href="https://inuka.notion.site/f6cf19676f4b47728e512053ad51ddd2"
            target="_blank"
            rel="noopener noreferrer"
            className="text-label tracking-wide-editorial uppercase text-gold hover:text-ivory transition-colors duration-500 flex items-center gap-2"
          >
            View full portfolio
            <svg
              className="w-3 h-3"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
