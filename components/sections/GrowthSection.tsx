'use client'

import { motion } from 'framer-motion'
import { fadeUp, slideLeft, slideRight, staggerContainer, viewportOnce } from '@/lib/animations'
import GrowthAnimation from '@/components/animations/GrowthAnimation'


export default function GrowthSection() {
  return (
    <section
      id="growth"
      className="section-padding relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #fff8f1 0%, #feeedd 50%, #fff8f1 100%)' }}
    >
      {/* Subtle texture lines */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'repeating-linear-gradient(45deg, #e3630d 0, #e3630d 1px, transparent 0, transparent 50%)',
          backgroundSize: '20px 20px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">

        {/* Opening text */}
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
            style={{ color: '#e3630d' }}
          >
            The Growth Story
          </motion.span>

          <motion.h2
            variants={fadeUp}
            className="font-display font-semibold leading-tight tracking-tight"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', color: '#1a1210' }}
          >
            Every great business{' '}
            <span className="text-gradient-autumn italic">starts small</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-5 font-body text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ color: '#6b5c52' }}
          >
            We understand the journey. From a bold idea to a thriving enterprise — we walk every step with you, building digital roots that grow strong and reach wide.
          </motion.p>
        </motion.div>

        {/* Growth animation sequence */}
        <div className="mb-24">
          <GrowthAnimation />
        </div>

        {/* Two column — text storytelling */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <motion.div
            variants={slideLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <div
              className="relative p-8 md:p-10 rounded-3xl overflow-hidden"
              style={{ background: 'white', boxShadow: '0 8px 48px rgba(227,99,13,0.08)' }}
            >
              {/* Decorative leaf */}
              <div className="absolute top-6 right-6 opacity-10">
                <svg width="60" height="80" viewBox="0 0 60 80" fill="none">
                  <path d="M30 0 C55 10, 60 40, 40 65 L30 80 L20 65 C0 40, 5 10, 30 0 Z" fill="#e3630d" />
                </svg>
              </div>

              <span className="text-xs font-body font-semibold tracking-widest uppercase mb-3 block" style={{ color: '#e3630d' }}>
                Phase 01
              </span>
              <h3 className="font-display text-2xl font-semibold mb-4" style={{ color: '#1a1210' }}>
                We Listen Before We Build
              </h3>
              <p className="font-body text-base leading-relaxed mb-6" style={{ color: '#6b5c52' }}>
                Every tree needs the right soil. Before a single line of code, we dive deep into understanding your business, your customers, and your goals. This roots everything we build in real strategy.
              </p>
              <ul className="space-y-3">
                {['Discovery workshop', 'Competitor analysis', 'User research', 'Strategic roadmap'].map((item) => (
                  <li key={item} className="flex items-center gap-3 font-body text-sm" style={{ color: '#6b5c52' }}>
                    <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: 'rgba(227,99,13,0.1)' }}>
                      <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                        <path d="M1 4l2 2 4-4" stroke="#e3630d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right */}
          <motion.div
            variants={slideRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="space-y-6"
          >
            {[
              {
                phase: '02',
                title: 'Design with Purpose',
                desc: 'We create beautiful interfaces grounded in conversion psychology. Every pixel earns its place.',
                color: '#d4a017',
              },
              {
                phase: '03',
                title: 'Build for Performance',
                desc: 'Lightning-fast sites that rank, convert, and scale. Clean code is our standard, not our exception.',
                color: '#b5451b',
              },
              {
                phase: '04',
                title: 'Grow Together',
                desc: 'Launch is just the beginning. We monitor, optimize, and iterate to compound your growth over time.',
                color: '#e3630d',
              },
            ].map((item) => (
              <div
                key={item.phase}
                className="flex gap-5 p-6 rounded-2xl group transition-all duration-300 hover:shadow-warm cursor-pointer"
                style={{ background: 'white' }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 font-display text-sm font-semibold text-white"
                  style={{ background: item.color }}
                >
                  {item.phase}
                </div>
                <div>
                  <h4 className="font-display text-lg font-semibold mb-1" style={{ color: '#1a1210' }}>
                    {item.title}
                  </h4>
                  <p className="font-body text-sm leading-relaxed" style={{ color: '#6b5c52' }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
