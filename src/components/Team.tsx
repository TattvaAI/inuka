'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const team = [
  {
    name: 'Gautam Shewakramani',
    role: 'Co-Founder & General Partner',
    bio: 'Founded AudioCompass in 2011, a consumer internet startup. Raised seed funding from Blume Ventures, built the business over 6 years, reached profitability — but shut it down when they weren\'t hitting venture scale. After that, was the first international hire at Quora and started the international team at Skillshare. Has been angel investing since 2011 and ran On Deck\'s accelerator fund in India before starting Inuka Capital with Raj.',
    linkedin: 'https://www.linkedin.com/in/gshewakr',
  },
  {
    name: 'Raj Sheth',
    role: 'Co-Founder & General Partner',
    bio: '4x founder. First two companies were B2C — both failed. Company 3, Recruiterbox, became part of the first cohort of breakout SaaS companies from India. Bootstrapped to several million dollars in ARR, then sold to a private equity firm. Used the proceeds to acquire a flatlining company (Flydata), turned it around, and eventually sold to a direct competitor.',
    linkedin: 'https://www.linkedin.com/in/rajsheth81/',
  },
]

export default function Team() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="team"
      ref={ref}
      className="relative py-section px-page-x bg-ink-950 text-ivory overflow-hidden"
    >
      {/* Background element */}
      <div className="absolute top-1/4 right-0 w-[30vw] h-[30vw] rounded-full opacity-[0.03]"
        style={{ background: 'radial-gradient(circle, #c9a96e, transparent 70%)' }}
      />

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
            05 — Team
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h2
          className="font-display text-headline-1 tracking-editorial text-ivory max-w-[12ch] mb-20"
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          The people behind Inuka.
        </motion.h2>

        {/* Team grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              className="group"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 1,
                delay: 0.4 + i * 0.2,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {/* Placeholder avatar */}
              <div className="w-full aspect-[4/3] bg-charcoal mb-8 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-display text-8xl tracking-editorial text-ivory/5">
                    {member.name.charAt(0)}
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-ink-950/50 to-transparent" />
              </div>

              <h3 className="font-display text-headline-3 tracking-editorial text-ivory mb-2">
                {member.name}
              </h3>
              <p className="text-label tracking-wide-editorial uppercase text-gold mb-4">
                {member.role}
              </p>
              <p className="text-body text-pearl leading-relaxed mb-6 max-w-[40ch]">
                {member.bio}
              </p>
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-label tracking-wide-editorial uppercase text-ivory/60 hover:text-gold transition-colors duration-500"
              >
                LinkedIn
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
          ))}
        </div>
      </div>
    </section>
  )
}
