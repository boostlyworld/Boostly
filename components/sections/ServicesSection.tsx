'use client'

import { motion } from 'framer-motion'
import { Code2, Palette, TrendingUp, Search, ShoppingCart, Gauge } from 'lucide-react'
import { staggerContainer, cardItem, fadeUp, viewportOnce } from '@/lib/animations'

const services = [
  {
    icon: Palette,
    title: 'Web Design',
    description: 'Visually stunning, conversion-focused designs that communicate your brand story and guide visitors to action.',
    color: '#e3630d',
    bg: 'rgba(227,99,13,0.06)',
  },
  {
    icon: Code2,
    title: 'Development',
    description: 'Blazing-fast, accessible websites built with modern frameworks. Clean code, optimized performance.',
    color: '#d4a017',
    bg: 'rgba(212,160,23,0.06)',
  },
  {
    icon: TrendingUp,
    title: 'Growth Strategy',
    description: 'Data-driven strategies that attract qualified traffic, nurture leads, and accelerate revenue growth.',
    color: '#b5451b',
    bg: 'rgba(181,69,27,0.06)',
  },
  {
    icon: Search,
    title: 'SEO & Content',
    description: 'Search engine optimization and content strategies that build lasting organic visibility.',
    color: '#e3630d',
    bg: 'rgba(227,99,13,0.06)',
  },
  {
    icon: ShoppingCart,
    title: 'E-Commerce',
    description: 'High-converting online stores designed to maximize sales and deliver exceptional shopping experiences.',
    color: '#d4a017',
    bg: 'rgba(212,160,23,0.06)',
  },
  {
    icon: Gauge,
    title: 'Performance',
    description: 'Speed optimization, Core Web Vitals, and technical audits to ensure peak performance at all times.',
    color: '#7a4e3b',
    bg: 'rgba(122,78,59,0.06)',
  },
]

export default function ServicesSection() {
  return (
    <section id="services" className="section-padding" style={{ background: '#ffffff' }}>
      <div className="max-w-7xl mx-auto px-6 md:px-10">

        {/* Header */}
        <motion.div
          className="text-center mb-16 md:mb-20"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.div variants={fadeUp}>
            <span
              className="inline-block text-xs font-body font-semibold tracking-widest uppercase mb-4"
              style={{ color: '#e3630d' }}
            >
              What We Do
            </span>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="font-display font-semibold leading-tight tracking-tight"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#1a1210' }}
          >
            Services Built for{' '}
            <span className="text-gradient-autumn italic">Real Growth</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-4 font-body text-lg max-w-xl mx-auto"
            style={{ color: '#6b5c52' }}
          >
            Every service we offer is designed with one goal in mind: sustainable business growth.
          </motion.p>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              variants={cardItem}
              className="card-hover group relative p-7 rounded-3xl cursor-pointer"
              style={{
                background: '#fafaf9',
                border: '1.5px solid rgba(0,0,0,0.05)',
              }}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
            >
              {/* Icon */}
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                style={{ background: service.bg }}
              >
                <service.icon size={22} style={{ color: service.color }} />
              </div>

              {/* Content */}
              <h3
                className="font-display text-xl font-semibold mb-2.5"
                style={{ color: '#1a1210' }}
              >
                {service.title}
              </h3>
              <p
                className="font-body text-sm leading-relaxed"
                style={{ color: '#6b5c52' }}
              >
                {service.description}
              </p>

              {/* Arrow */}
              <div
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-body font-semibold uppercase tracking-wide transition-all duration-300 group-hover:gap-2.5"
                style={{ color: service.color }}
              >
                Learn more
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              {/* Hover gradient overlay */}
              <div
                className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300"
                style={{ background: `radial-gradient(circle at top left, ${service.bg} 0%, transparent 70%)` }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
