'use client'

import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef, useState } from 'react'

const faqs = [
  {
    question: 'Do you lead?',
    answer: 'Yes. We build original conviction and have led financing rounds in many of our investments.',
  },
  {
    question: 'What is your check size and stage focus?',
    answer: 'We invest $150K–$500K, usually in a company\'s first institutional round of fundraising at pre-seed and seed stage.',
  },
  {
    question: 'Do you have a sector and geo focus?',
    answer: 'We focus on companies being built in India. We\'re excited about the digitization of Indian businesses and believe companies enabling higher efficiency will create massive value.',
  },
  {
    question: 'Do you co-invest if I already have a lead investor?',
    answer: 'Yes, we\'re open to co-investing and participating alongside other lead investors.',
  },
  {
    question: 'What if I\'ve raised money before?',
    answer: 'We typically invest in a company\'s first institutional round, but we\'re open to conversations with founders at various stages.',
  },
  {
    question: 'How do you add value beyond the money?',
    answer: 'As operators who\'ve founded and exited companies, we work closely with founders to de-risk their business and navigate the journey from 0 to 1 and beyond.',
  },
  {
    question: 'Why is the fund called Inuka Capital?',
    answer: '"Inuka" means "to rise" in Swahili — reflecting our belief in the rise of Indian businesses and the founders building them.',
  },
]

export default function FAQ() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section
      ref={ref}
      className="relative py-section px-page-x bg-ivory overflow-hidden"
    >
      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Section label */}
        <motion.div
          className="flex items-center gap-4 mb-20"
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="w-12 h-[1px] bg-ink-950" />
          <span className="text-label tracking-wide-editorial uppercase text-steel">
            About the Fund
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h2
          className="font-display text-headline-2 tracking-editorial text-ink-950 max-w-[14ch] mb-16"
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          Common questions.
        </motion.h2>

        {/* FAQ items */}
        <div className="space-y-0">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              className="border-t border-ink-950/10 last:border-b"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: 0.4 + i * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between py-6 md:py-8 text-left group"
              >
                <span className="font-display text-title tracking-editorial text-ink-950 pr-8 group-hover:text-gold transition-colors duration-300">
                  {faq.question}
                </span>
                <motion.span
                  className="text-ink-950 text-xl flex-shrink-0"
                  animate={{ rotate: openIndex === i ? 45 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  +
                </motion.span>
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="text-body text-silver leading-relaxed pb-6 md:pb-8 max-w-[55ch]">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
