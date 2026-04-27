'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Mail, Phone } from 'lucide-react'
import { staggerContainer, fadeUp, scaleIn, viewportOnce } from '@/lib/animations'
import FallingLeaves from '@/components/animations/FallingLeaves'

export default function CTASection() {
  return (
    <section
      id="contact"
      className="section-padding relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #fff8f1 0%, #feeedd 40%, #fcd8b0 100%)' }}
    >
      {/* Falling leaves */}
      <FallingLeaves count={12} />

      {/* Big decorative leaf */}
      <div className="absolute -bottom-20 -right-20 opacity-[0.07] pointer-events-none">
        <svg width="400" height="520" viewBox="0 0 400 520" fill="none">
          <path d="M200 0 C380 80, 400 240, 280 400 L200 520 L120 400 C0 240, 20 80, 200 0 Z" fill="#e3630d" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        <div className="max-w-4xl mx-auto text-center">

          {/* Icon */}
          <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="flex justify-center mb-8"
          >
            <div
              className="w-20 h-20 rounded-3xl flex items-center justify-center"
              style={{ background: 'rgba(227,99,13,0.1)', border: '1.5px solid rgba(227,99,13,0.15)' }}
            >
              <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
                {/* Harvest / fruit icon */}
                <circle cx="20" cy="22" r="12" fill="#e3630d" opacity={0.85} />
                <circle cx="20" cy="22" r="8" fill="#f59940" />
                <path d="M20 10 C22 6, 28 6, 26 12" stroke="#3d5a3e" strokeWidth="2" strokeLinecap="round" fill="none" />
                <path d="M20 10 C18 6, 12 6, 14 12" stroke="#6b7c5c" strokeWidth="1.5" strokeLinecap="round" fill="none" />
              </svg>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.div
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
              Ready to Harvest?
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className="font-display font-semibold leading-tight tracking-tight mb-6"
              style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', color: '#1a1210' }}
            >
              Ready to grow{' '}
              <span className="text-gradient-autumn italic">your business?</span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="font-body text-lg leading-relaxed mb-10 max-w-2xl mx-auto"
              style={{ color: '#6b5c52' }}
            >
              Let's plant the seeds of your digital success together. Schedule a free discovery call and let's map out your growth story — no pressure, no jargon.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              variants={fadeUp}
              className="flex flex-wrap items-center justify-center gap-4 mb-12"
            >
              <a
                href="mailto:hello@boostly.co"
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl font-body font-semibold text-white text-base transition-all duration-300 hover:shadow-warm-lg hover:scale-[1.02]"
                style={{ background: 'linear-gradient(135deg, #f59940 0%, #e3630d 100%)' }}
              >
                <Mail size={18} />
                Start the Conversation
                <ArrowRight size={18} />
              </a>
              <a
                href="tel:+1234567890"
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl font-body font-semibold text-base transition-all duration-300 hover:shadow-warm"
                style={{
                  background: 'white',
                  color: '#e3630d',
                  border: '1.5px solid rgba(227,99,13,0.2)',
                }}
              >
                <Phone size={18} />
                Book a Call
              </a>
            </motion.div>

            {/* Trust signals */}
            <motion.div
              variants={fadeUp}
              className="flex flex-wrap items-center justify-center gap-8"
            >
              {[
                '🌱 Free discovery session',
                '⚡ Results in 6–8 weeks',
                '🎯 ROI-focused approach',
              ].map((item) => (
                <div
                  key={item}
                  className="font-body text-sm"
                  style={{ color: '#a07550' }}
                >
                  {item}
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom decorative divider */}
        <motion.div
          className="mt-20 flex items-center gap-4"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <div className="flex-1 h-px" style={{ background: 'rgba(227,99,13,0.12)' }} />
          <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8 opacity-30">
            <rect x="14" y="18" width="4" height="10" rx="1" fill="#7a4e3b" />
            <ellipse cx="16" cy="16" rx="10" ry="9" fill="#e3630d" opacity={0.85} />
            <ellipse cx="16" cy="10" rx="7" ry="6" fill="#f59940" />
          </svg>
          <div className="flex-1 h-px" style={{ background: 'rgba(227,99,13,0.12)' }} />
        </motion.div>
      </div>
    </section>
  )
}
