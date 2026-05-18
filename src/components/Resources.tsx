'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const resources = [
  {
    title: 'India Cap Table Template',
    description: 'A free, easy-to-use Google Sheet for founders in India to model out dilution in their first round of fundraising.',
    tag: 'Company Building',
    url: 'https://docs.google.com/spreadsheets/d/1zHYWm8ZB5YjMg5eHn3vIr4IkXjEQRymiMdElR2TaJjE/edit?usp=sharing',
    icon: 'sheet',
  },
  {
    title: 'Open Sourcing Our Screening Process',
    description: 'A detailed look at how we evaluate investment opportunities, our tools stack, and how we use AI in our process.',
    tag: 'Fund Ops',
    url: 'https://www.inuka.vc/Open-sourcing-Inuka-Capital-s-screening-process-and-how-we-use-AI-230f6610ce80801c8bbad570a17f73ce',
    icon: 'doc',
  },
  {
    title: 'Full Portfolio',
    description: 'View all 17 portfolio companies we\'ve backed, with details on each investment.',
    tag: 'Portfolio',
    url: 'https://inuka.notion.site/f6cf19676f4b47728e512053ad51ddd2',
    icon: 'grid',
  },
  {
    title: 'Join Our Team',
    description: 'We\'re hiring our first full-time team member in Bangalore. Work directly with the GPs.',
    tag: 'Careers',
    url: 'https://inuka.notion.site/Inuka-Capital-is-hiring-a-founding-team-member-17ef6610ce808047bc04da79713aa364',
    icon: 'people',
  },
]

export default function Resources() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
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
            Resources
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h2
          className="font-display text-headline-2 tracking-editorial text-ink-950 max-w-[14ch] mb-16"
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          Free resources for founders.
        </motion.h2>

        {/* Resource grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {resources.map((resource, i) => (
            <motion.a
              key={resource.title}
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block bg-ivory border border-ink-950/5 p-8 hover:border-ink-950/15 transition-all duration-500"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: 0.4 + i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <div className="flex items-start justify-between mb-4">
                <span className="text-label tracking-wide-editorial uppercase text-gold">
                  {resource.tag}
                </span>
                <svg
                  className="w-4 h-4 text-pearl group-hover:text-gold transition-colors duration-500"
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
              <h3 className="font-display text-title tracking-editorial text-ink-950 mb-3 group-hover:text-gold transition-colors duration-300">
                {resource.title}
              </h3>
              <p className="text-body text-silver leading-relaxed text-sm">
                {resource.description}
              </p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
