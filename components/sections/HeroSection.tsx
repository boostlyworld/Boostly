'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { fadeUp, staggerContainer } from '@/lib/animations'
import CyclingWord from '@/components/animations/CyclingWord'
import Button from '@/components/ui/Button'
import Image from 'next/image'

// Wind leaves identical in style to PresenceSection
function HeroWindLeaves() {
  const leaves = [
    { delay: 0,   y: '10%', duration: 6.2, size: 16, color: '#e3630d', drift: -18 },
    { delay: 1.4, y: '26%', duration: 7.8, size: 12, color: '#f59940', drift: 22  },
    { delay: 2.8, y: '45%', duration: 5.6, size: 20, color: '#d4a017', drift: -12 },
    { delay: 0.7, y: '62%', duration: 7.0, size: 14, color: '#b5451b', drift: 16  },
    { delay: 3.6, y: '76%', duration: 5.2, size: 18, color: '#e3630d', drift: -20 },
    { delay: 1.9, y: '18%', duration: 8.2, size: 10, color: '#f59940', drift: 14  },
    { delay: 4.2, y: '53%', duration: 6.0, size: 22, color: '#c47c2a', drift: -8  },
    { delay: 2.2, y: '86%', duration: 7.2, size: 13, color: '#e3630d', drift: 20  },
  ]

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-[1]">
      {leaves.map((leaf, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ top: leaf.y, left: '-6%' }}
          animate={{
            x: ['0vw', '112vw'],
            y: [0, leaf.drift, leaf.drift * -0.6, leaf.drift * 0.3, 0],
            rotate: [0, 140, 280, 420, 560],
          }}
          transition={{
            duration: leaf.duration,
            delay: leaf.delay,
            repeat: Infinity,
            repeatDelay: 3 + i * 0.4,
            ease: 'linear',
            y: { ease: 'easeInOut', times: [0, 0.25, 0.5, 0.75, 1] },
          }}
        >
          <svg width={leaf.size} height={Math.round(leaf.size * 1.35)} viewBox="0 0 20 27" fill="none">
            <path
              d="M10 0 C19 5, 20 14, 13 21 L10 27 L7 21 C0 14, 1 5, 10 0 Z"
              fill={leaf.color}
              opacity={0.76}
            />
            <line x1="10" y1="2" x2="10" y2="25"
              stroke={leaf.color} strokeWidth="0.9" opacity={0.35}
              style={{ filter: 'brightness(0.55)' }}
            />
          </svg>
        </motion.div>
      ))}
    </div>
  )
}

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #ffffff 0%, #fff8f1 60%, #feeedd 100%)' }}
    >
      {/* Wind leaves — same as Presence/About section */}
      <HeroWindLeaves />

      {/* Soft radial glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div
          className="absolute -top-40 -right-40 w-[700px] h-[700px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(227,99,13,0.04) 0%, transparent 68%)' }}
        />
        <div
          className="absolute -bottom-24 -left-24 w-[500px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(212,160,23,0.05) 0%, transparent 68%)' }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-screen py-32 lg:py-24">

          {/* ── Left: Content ── */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-start gap-6"
          >
            {/* Badge */}
            <motion.div variants={fadeUp}>
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-body font-semibold tracking-wide uppercase"
                style={{
                  background: 'rgba(227,99,13,0.07)',
                  color: '#e3630d',
                  border: '1px solid rgba(227,99,13,0.15)',
                }}
              >
                <Sparkles size={12} />
                Premium Web Agency
              </div>
            </motion.div>

            {/* Headline with cycling word */}
            <motion.h1
              variants={fadeUp}
              className="font-display font-semibold leading-[1.12] tracking-tight"
              style={{ fontSize: 'clamp(2.4rem, 5.2vw, 4rem)', color: '#1a1210' }}
            >
              We Build Websites That{' '}
              <CyclingWord />{' '}
              Your Business
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={fadeUp}
              className="font-body text-lg leading-relaxed max-w-lg"
              style={{ color: '#6b5c52' }}
            >
              From seed to full bloom — we craft high-performance digital experiences that attract, convert, and retain customers. Your growth story starts here.
            </motion.p>

            {/* Stats row */}
            <motion.div variants={fadeUp} className="flex items-center gap-8 py-1">
              {[
                { value: '150+', label: 'Projects' },
                { value: '98%',  label: 'Satisfaction' },
                { value: '3×',   label: 'Avg Growth' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-2xl font-semibold" style={{ color: '#1a1210' }}>
                    {stat.value}
                  </div>
                  <div className="font-body text-xs" style={{ color: '#a07550' }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4">
              <Button size="lg">
                Start Growing
                <ArrowRight size={18} />
              </Button>
              <Button size="lg" variant="secondary">
                View Our Work
              </Button>
            </motion.div>

            {/* Social proof */}
            <motion.div variants={fadeUp} className="flex items-center gap-3 pt-1">
              <div className="flex -space-x-2">
                {['#e3630d', '#f59940', '#d4a017', '#b5451b'].map((color, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold"
                    style={{ background: color, zIndex: 4 - i }}
                  >
                    {['A', 'B', 'C', 'D'][i]}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[1,2,3,4,5].map(i => (
                    <svg key={i} width="12" height="12" viewBox="0 0 12 12" fill="#d4a017">
                      <path d="M6 1l1.3 2.6 2.9.4-2.1 2 .5 2.9L6 7.5 3.4 8.9l.5-2.9-2.1-2 2.9-.4z" />
                    </svg>
                  ))}
                </div>
                <p className="text-xs font-body" style={{ color: '#6b5c52' }}>
                  Trusted by 150+ businesses
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* ── Right: Realistic tree — no floating cards ── */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden lg:flex items-end justify-center overflow-visible"
            style={{ height: '500px' }}
          >
            {/* Warm ground glow */}
            <div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[340px] h-[100px] rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(ellipse, rgba(227,99,13,0.10) 0%, transparent 70%)' }}
            />
            {/* Diffuse canopy glow */}
            <div
              className="absolute top-10 left-1/2 -translate-x-1/2 w-[420px] h-[360px] rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(ellipse, rgba(245,153,64,0.07) 0%, transparent 65%)' }}
            />
            {/* Realistic tree — large, clean */}
            <Image
              src="/tree2.png"
              alt="Autumn tree"
              width={700}
              height={760}
              className="object-contain w-[700px] h-[760px]"
              style={{ marginBottom: '-120px' }}
              priority
            />
          </motion.div>

        </div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-28 pointer-events-none z-[2]"
        style={{ background: 'linear-gradient(to bottom, transparent, #fff8f1)' }}
      />
    </section>
  )
}
