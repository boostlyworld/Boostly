'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { fadeUp, slideLeft, slideRight, staggerContainer, viewportOnce } from '@/lib/animations'
import { Globe, Zap, Shield, Users } from 'lucide-react'

const stats = [
  { value: '150+', label: 'Projects Delivered', icon: Globe },
  { value: '3.2×', label: 'Average ROI', icon: Zap },
  { value: '98%', label: 'Client Retention', icon: Shield },
  { value: '40+', label: 'Industries Served', icon: Users },
]

// Wind leaves that blow across the section
function WindLeaves() {
  const leaves = [
    { delay: 0, y: '15%', duration: 3.5, size: 18, color: '#e3630d' },
    { delay: 0.8, y: '35%', duration: 4, size: 14, color: '#f59940' },
    { delay: 1.5, y: '55%', duration: 3, size: 22, color: '#d4a017' },
    { delay: 2.2, y: '25%', duration: 4.5, size: 16, color: '#b5451b' },
    { delay: 3, y: '70%', duration: 3.2, size: 12, color: '#e3630d' },
    { delay: 0.4, y: '80%', duration: 4.2, size: 20, color: '#f59940' },
  ]

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {leaves.map((leaf, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ top: leaf.y, left: '-5%' }}
          animate={{
            x: ['0vw', '110vw'],
            y: [0, -20, 30, -10, 0],
            rotate: [0, 120, 250, 380, 480],
          }}
          transition={{
            duration: leaf.duration,
            delay: leaf.delay,
            repeat: Infinity,
            repeatDelay: 2.5,
            ease: 'linear',
          }}
        >
          <svg width={leaf.size} height={leaf.size * 1.3} viewBox="0 0 20 26" fill="none">
            <path
              d="M10 0 C18 4, 20 12, 14 20 L10 26 L6 20 C0 12, 2 4, 10 0 Z"
              fill={leaf.color}
              opacity={0.75}
            />
          </svg>
        </motion.div>
      ))}
    </div>
  )
}

export default function PresenceSection() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const bgX = useTransform(scrollYProgress, [0, 1], ['-3%', '3%'])

  return (
    <section
      ref={sectionRef}
      id="about"
      className="section-padding relative overflow-hidden"
      style={{ background: '#1a1210' }}
    >
      {/* Wind leaves */}
      <WindLeaves />

      {/* Parallax background layer */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ x: bgX }}
      >
        <div
          className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-5"
          style={{ background: 'radial-gradient(circle, #f59940 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-5"
          style={{ background: 'radial-gradient(circle, #e3630d 0%, transparent 70%)' }}
        />
      </motion.div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 text-white">

        {/* Header */}
        <motion.div
          className="text-center mb-20"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.span
            variants={fadeUp}
            className="inline-block text-xs font-body font-semibold tracking-widest uppercase mb-4"
            style={{ color: '#f59940' }}
          >
            Strong Presence
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="font-display font-semibold leading-tight tracking-tight"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}
          >
            Built to{' '}
            <span style={{ color: '#f59940' }}>Withstand</span>
            {' '}Any Season
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-5 font-body text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ color: 'rgba(255,255,255,0.6)' }}
          >
            Like a mature tree in autumn wind, your digital presence should be deeply rooted — visible, resilient, and unmistakably yours.
          </motion.p>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              className="text-center p-6 rounded-2xl"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
            >
              <stat.icon size={20} style={{ color: '#f59940', margin: '0 auto 12px' }} />
              <div className="font-display text-3xl font-semibold mb-1" style={{ color: '#f59940' }}>
                {stat.value}
              </div>
              <div className="font-body text-xs" style={{ color: 'rgba(255,255,255,0.45)' }}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Two column features */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <motion.div
            variants={slideLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="space-y-5"
          >
            <h3
              className="font-display text-2xl md:text-3xl font-semibold leading-snug"
            >
              Your brand deserves to be seen — loudly and clearly.
            </h3>
            <p
              className="font-body text-base leading-relaxed"
              style={{ color: 'rgba(255,255,255,0.58)' }}
            >
              We engineer visibility. From technical SEO to performance optimization, we build digital presences that rank, convert, and compound over time. No shortcuts, no black-hat tricks — just sustainable growth.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              {['Technical SEO', 'Core Web Vitals', 'Conversion Rate', 'Brand Authority', 'Analytics'].map((tag) => (
                <span
                  key={tag}
                  className="px-3.5 py-1.5 rounded-full text-xs font-body font-medium"
                  style={{
                    background: 'rgba(245,153,64,0.1)',
                    color: '#f59940',
                    border: '1px solid rgba(245,153,64,0.2)',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={slideRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-1 gap-4"
          >
            {[
              { title: 'Performance First', desc: '100% of our sites score 90+ on Google PageSpeed.', pct: 95 },
              { title: 'Conversion Optimized', desc: 'Average 2.8× improvement in conversion rates.', pct: 78 },
              { title: 'SEO Ready', desc: 'Every site is built with search visibility from day one.', pct: 88 },
            ].map((item) => (
              <div
                key={item.title}
                className="p-5 rounded-2xl"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-body text-sm font-medium text-white">{item.title}</span>
                  <span className="font-display text-sm font-semibold" style={{ color: '#f59940' }}>{item.pct}%</span>
                </div>
                <div className="h-1.5 rounded-full mb-2" style={{ background: 'rgba(255,255,255,0.08)' }}>
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: 'linear-gradient(90deg, #f59940, #e3630d)', width: `${item.pct}%` }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.pct}%` }}
                    viewport={viewportOnce}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
                  />
                </div>
                <p className="font-body text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
