'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const blogPosts = [
  {
    title: 'Building Luck',
    date: 'July 26, 2025',
    category: 'Thoughts',
    excerpt: 'Bamboos symbolize luck, prosperity, and resilience. That\'s why I bought the Lego Lucky Bamboo set — to literally "build my luck" and remind me that success in venture and company building has a luck component, but it can be built.',
    url: 'https://www.inuka.vc/Building-Luck-23cf6610ce8080f8aeebf5bff52fd84c',
  },
  {
    title: 'Open Sourcing Our Screening Process & How We Use AI',
    date: 'July 2025',
    category: 'Fund Ops',
    excerpt: 'Screening is a process of filtration, not of selection. The most expensive mistakes in venture are errors of omission. Here\'s a look at how we evaluate opportunities — our tools, our process, and the AI automation we\'ve built.',
    url: 'https://www.inuka.vc/Open-sourcing-Inuka-Capital-s-screening-process-and-how-we-use-AI-230f6610ce80801c8bbad570a17f73ce',
  },
  {
    title: 'India Cap Table Template',
    date: 'August 25, 2025',
    category: 'Company Building',
    excerpt: 'A free, easy-to-use template for founders in India to model out dilution in their first round of fundraising. Cap table math can be unintuitive — this template helps you understand what you\'re signing up for.',
    url: 'https://www.inuka.vc/inuka-india-cap-table',
  },
]

const categories = ['All Posts', 'Fund News', 'Fundraising', 'Company Building', 'Thesis', 'Fund Ops', 'Thoughts']

export default function Blog() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="blog"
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
            Insights
          </span>
        </motion.div>

        {/* Headline */}
        <motion.div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <motion.h2
            className="font-display text-headline-1 tracking-editorial text-ink-950 max-w-[14ch]"
            initial={{ opacity: 0, y: 60 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            How we think.
          </motion.h2>
          <motion.p
            className="text-body text-silver max-w-[35ch] leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            Occasionally we write stuff that offers a glimpse into how we&apos;re thinking.
          </motion.p>
        </motion.div>

        {/* Category tags */}
        <motion.div
          className="flex flex-wrap gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          {categories.map((cat) => (
            <span
              key={cat}
              className="text-label tracking-wide-editorial uppercase text-pearl border border-ink-950/10 px-4 py-2 hover:border-ink-950/30 transition-colors duration-300 cursor-pointer"
            >
              {cat}
            </span>
          ))}
        </motion.div>

        {/* Blog posts */}
        <div className="space-y-0">
          {blogPosts.map((post, i) => (
            <motion.a
              key={post.title}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block border-t border-ink-950/10 last:border-b py-8 md:py-10"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: 0.6 + i * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 md:gap-12">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-3">
                    <span className="text-label tracking-wide-editorial uppercase text-gold">
                      {post.category}
                    </span>
                    <span className="text-label tracking-wide-editorial uppercase text-pearl">
                      {post.date}
                    </span>
                  </div>
                  <h3 className="font-display text-headline-3 tracking-editorial text-ink-950 group-hover:text-gold transition-colors duration-500 mb-3">
                    {post.title}
                  </h3>
                  <p className="text-body text-silver leading-relaxed max-w-[60ch]">
                    {post.excerpt}
                  </p>
                </div>
                <svg
                  className="w-5 h-5 text-pearl group-hover:text-gold transition-colors duration-500 flex-shrink-0 mt-2"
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
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
