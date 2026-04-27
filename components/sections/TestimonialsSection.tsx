'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { staggerContainer, fadeUp, viewportOnce } from '@/lib/animations'

const testimonials = [
  {
    quote: "Boostly didn't just build us a website — they gave us a growth engine. Our leads tripled in the first quarter after launch. The team understood our vision from day one and executed flawlessly.",
    author: 'Sarah Chen',
    role: 'CEO, Harvest Finance',
    avatar: 'SC',
    color: '#e3630d',
    metric: '3× leads',
  },
  {
    quote: "Working with Boostly felt like partnering with a team that genuinely cared about our success. The attention to detail, the animations, the performance scores — everything exceeded our expectations.",
    author: 'Marcus Rodriguez',
    role: 'Founder, Canopy SaaS',
    avatar: 'MR',
    color: '#d4a017',
    metric: '+218% signups',
  },
  {
    quote: "Our e-commerce store was stuck at a 1.2% conversion rate. Six weeks after Boostly redesigned and optimized it, we hit 3.8%. That's real money. Incredible team.",
    author: 'Priya Sharma',
    role: 'Director, Rootgrow Co.',
    avatar: 'PS',
    color: '#3d5a3e',
    metric: '3.2× conversions',
  },
  {
    quote: "The intro animation alone stopped our whole team in their tracks. But beyond the visual wow, the site performs. 97 PageSpeed, top-3 rankings for our keywords within 2 months.",
    author: "James O'Brien",
    role: 'Creative Director, Amber Studio',
    avatar: 'JO',
    color: '#b5451b',
    metric: 'Top-3 rankings',
  },
]

export default function TestimonialsSection() {
  const [active, setActive] = useState(0)
  const [direction, setDirection] = useState(1)

  function goNext() {
    setDirection(1)
    setActive((prev) => (prev + 1) % testimonials.length)
  }

  function goPrev() {
    setDirection(-1)
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const t = testimonials[active]

  return (
    <section
      id="testimonials"
      className="section-padding relative overflow-hidden"
      style={{ background: '#ffffff' }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">

        {/* Header */}
        <motion.div
          className="text-center mb-16"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.span
            variants={fadeUp}
            className="inline-block text-xs font-body font-semibold tracking-widest uppercase mb-3"
            style={{ color: '#e3630d' }}
          >
            Client Stories
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="font-display font-semibold leading-tight tracking-tight"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#1a1210' }}
          >
            Words from the{' '}
            <span className="text-gradient-autumn italic">Garden</span>
          </motion.h2>
        </motion.div>

        {/* Testimonial card */}
        <div className="max-w-3xl mx-auto">
          <div
            className="relative p-8 md:p-12 rounded-3xl overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #fff8f1 0%, #feeedd 100%)',
              border: '1.5px solid rgba(227,99,13,0.1)',
            }}
          >
            {/* Big quote mark */}
            <div className="absolute top-6 right-8 opacity-[0.07]">
              <Quote size={80} style={{ color: '#e3630d' }} />
            </div>

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={active}
                custom={direction}
                initial={{ opacity: 0, x: direction * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -40 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Metric badge */}
                <div
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-body font-semibold mb-6"
                  style={{
                    background: 'rgba(227,99,13,0.08)',
                    color: t.color,
                    border: `1px solid ${t.color}22`,
                  }}
                >
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: t.color }} />
                  Result: {t.metric}
                </div>

                {/* Quote */}
                <blockquote
                  className="font-display text-xl md:text-2xl font-light leading-relaxed mb-8"
                  style={{ color: '#1a1210', fontStyle: 'italic' }}
                >
                  "{t.quote}"
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center font-body font-semibold text-sm text-white"
                    style={{ background: t.color }}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-body font-semibold text-sm" style={{ color: '#1a1210' }}>
                      {t.author}
                    </div>
                    <div className="font-body text-xs" style={{ color: '#6b5c52' }}>
                      {t.role}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Nav */}
            <div className="flex items-center gap-3 mt-8">
              <button
                onClick={goPrev}
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-105"
                style={{ background: 'rgba(227,99,13,0.08)', color: '#e3630d' }}
              >
                <ChevronLeft size={18} />
              </button>
              <div className="flex items-center gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => { setDirection(i > active ? 1 : -1); setActive(i) }}
                    className="transition-all duration-300 rounded-full"
                    style={{
                      width: i === active ? 24 : 8,
                      height: 8,
                      background: i === active ? '#e3630d' : 'rgba(227,99,13,0.2)',
                    }}
                  />
                ))}
              </div>
              <button
                onClick={goNext}
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-105"
                style={{ background: 'rgba(227,99,13,0.08)', color: '#e3630d' }}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Client logo strip */}
        <motion.div
          className="mt-20 text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <p className="font-body text-xs tracking-widest uppercase mb-8" style={{ color: '#c0a882' }}>
            Trusted by ambitious teams
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            {['Harvest Co.', 'Rootgrow', 'Canopy', 'Amber Studio', 'NorthLeaf', 'GoldenRoot'].map((name) => (
              <div
                key={name}
                className="font-display text-lg font-semibold opacity-25 hover:opacity-50 transition-opacity duration-300"
                style={{ color: '#7a4e3b' }}
              >
                {name}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
