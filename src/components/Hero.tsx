'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, 200])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.6], [1, 0.95])

  const headlineWords = ['Investing', 'in', 'the', 'future', 'of', 'India']
  const subtitle = 'Operator-led venture capital. $10M Fund I. 17 portfolio companies. Pre-seed and seed founders building in India.'

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-end pb-16 md:pb-24 px-page-x overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-warm via-ivory to-ivory" />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #0c0a09 1px, transparent 1px),
            linear-gradient(to bottom, #0c0a09 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />

      {/* Top tag line */}
      <motion.div
        className="absolute top-28 md:top-32 left-page-x right-page-x flex justify-between items-center"
        style={{ opacity }}
      >
        <motion.span
          className="text-label tracking-wide-editorial uppercase text-pearl"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          Est. 2021 — India
        </motion.span>
        <motion.span
          className="text-label tracking-wide-editorial uppercase text-pearl hidden md:block"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 1.4, ease: [0.16, 1, 0.3, 1] }}
        >
          Pre-Seed & Seed
        </motion.span>
      </motion.div>

      {/* Main headline */}
      <motion.div style={{ y, opacity, scale }} className="relative z-10">
        <h1 className="font-display text-hero tracking-editorial text-ink-950 max-w-[14ch] mb-8">
          {headlineWords.map((word, i) => (
            <motion.span
              key={word}
              className="inline-block mr-[0.25em]"
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1.2,
                delay: 0.3 + i * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <motion.p
            className="text-body-lg text-silver max-w-[40ch] leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: 1,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {subtitle}
          </motion.p>

          <motion.div
            className="flex items-center gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
          >
            <div className="w-12 h-[1px] bg-pearl" />
            <span className="text-label tracking-wide-editorial uppercase text-pearl">
              Scroll to explore
            </span>
          </motion.div>
        </div>
      </motion.div>

      {/* Decorative vertical line */}
      <motion.div
        className="absolute bottom-0 left-1/2 w-[1px] bg-gradient-to-b from-transparent via-pearl to-transparent h-32"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.5, delay: 2, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: 'bottom' }}
      />
    </section>
  )
}
