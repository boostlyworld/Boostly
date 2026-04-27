'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { staggerContainer, cardItem, fadeUp, viewportOnce } from '@/lib/animations'

const projects = [
  {
    title: 'Harvest Finance',
    category: 'Fintech · Web App',
    description: 'A modern banking dashboard with real-time portfolio tracking and investment insights.',
    color: '#e3630d',
    bgGradient: 'linear-gradient(135deg, #fff8f1 0%, #fcd8b0 100%)',
    tags: ['Next.js', 'Finance', 'Dashboard'],
    metric: '+420% engagement',
    size: 'large',
  },
  {
    title: 'Rootgrow Co.',
    category: 'E-Commerce',
    description: 'Plant nursery brand with immersive product pages and seamless checkout.',
    color: '#3d5a3e',
    bgGradient: 'linear-gradient(135deg, #f0f4f0 0%, #d8e8d8 100%)',
    tags: ['Shopify', 'Branding'],
    metric: '3.1× conversions',
    size: 'small',
  },
  {
    title: 'Amber Studio',
    category: 'Creative Agency',
    description: 'Portfolio site for a design studio — bold typography, smooth transitions.',
    color: '#d4a017',
    bgGradient: 'linear-gradient(135deg, #fefdf5 0%, #fdf0c0 100%)',
    tags: ['Framer', 'Motion'],
    metric: '98 PageSpeed',
    size: 'small',
  },
  {
    title: 'Canopy SaaS',
    category: 'SaaS · Marketing',
    description: 'High-converting landing page and onboarding flow for a project management tool.',
    color: '#b5451b',
    bgGradient: 'linear-gradient(135deg, #fff5f2 0%, #fdd8c8 100%)',
    tags: ['React', 'SaaS', 'Growth'],
    metric: '+218% signups',
    size: 'large',
  },
]

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="section-padding" style={{ background: '#fafaf9' }}>
      <div className="max-w-7xl mx-auto px-6 md:px-10">

        {/* Header */}
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <div className="overflow-visible">
            <motion.span
              variants={fadeUp}
              className="inline-block text-xs font-body font-semibold tracking-widest uppercase mb-3"
              style={{ color: '#e3630d' }}
            >
              Our Work
            </motion.span>
            <motion.h2
              variants={fadeUp}
              className="font-display font-semibold tracking-tight"
              style={{
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                color: '#1a1210',
                lineHeight: 1.35,
                paddingRight: '0.3em',
                paddingBottom: '0.1em',
              }}
            >
              Results We&apos;re{' '}
              <span
                className="text-gradient-autumn italic"
                style={{ paddingRight: '0.30em' }}
              >
                Proud Of
              </span>
            </motion.h2>
          </div>
          <motion.a
            variants={fadeUp}
            href="#contact"
            className="inline-flex items-center gap-2 font-body text-sm font-semibold group"
            style={{ color: '#e3630d' }}
          >
            View all projects
            <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.a>
        </motion.div>

        {/* Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              variants={cardItem}
              className="group relative rounded-3xl overflow-hidden cursor-pointer"
              style={{
                background: project.bgGradient,
                border: '1.5px solid rgba(0,0,0,0.04)',
                minHeight: project.size === 'large' ? '320px' : '260px',
              }}
              whileHover={{ y: -4, scale: 1.01 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="p-7 md:p-8 h-full flex flex-col justify-between">
                <div>
                  {/* Category */}
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className="text-xs font-body font-semibold tracking-widest uppercase"
                      style={{ color: project.color, opacity: 0.7 }}
                    >
                      {project.category}
                    </span>
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-y-1 group-hover:translate-y-0"
                      style={{ background: project.color }}
                    >
                      <ArrowUpRight size={14} color="white" />
                    </div>
                  </div>

                  <h3
                    className="font-display text-2xl font-semibold mb-2"
                    style={{ color: '#1a1210' }}
                  >
                    {project.title}
                  </h3>
                  <p
                    className="font-body text-sm leading-relaxed max-w-xs"
                    style={{ color: '#6b5c52' }}
                  >
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg text-xs font-body font-medium"
                        style={{
                          background: 'rgba(255,255,255,0.6)',
                          color: '#6b5c52',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Metric */}
                  <div
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-sm font-display font-semibold"
                    style={{
                      background: 'rgba(255,255,255,0.8)',
                      color: project.color,
                    }}
                  >
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: project.color }} />
                    {project.metric}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
