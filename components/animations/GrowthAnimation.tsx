'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

interface GrowthStageProps {
  stage: number
  label: string
  description: string
  delay?: number
}

function Seed({ active }: { active: boolean }) {
  return (
    <motion.svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
      {/* Ground line */}
      <motion.line x1="10" y1="75" x2="90" y2="75" stroke="#c0a882" strokeWidth="2" opacity={0.4} />
      {/* Seed shape */}
      <motion.ellipse
        cx="50" cy="72"
        rx="12" ry="8"
        fill="#7a4e3b"
        initial={{ scale: 0 }}
        animate={active ? { scale: 1 } : { scale: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: '50px 72px' }}
      />
      <motion.ellipse cx="50" cy="72" rx="6" ry="4" fill="#bc4b0d" opacity={0.5}
        initial={{ scale: 0 }}
        animate={active ? { scale: 1 } : { scale: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        style={{ transformOrigin: '50px 72px' }}
      />
      {/* Soil dots */}
      {active && [38, 50, 62].map((x, i) => (
        <motion.circle key={i} cx={x} cy={77} r={2} fill="#c0a882" opacity={0.5}
          initial={{ scale: 0 }} animate={{ scale: 1 }}
          transition={{ delay: 0.2 + i * 0.05 }}
        />
      ))}
    </motion.svg>
  )
}

function Sprout({ active }: { active: boolean }) {
  return (
    <motion.svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
      <motion.line x1="10" y1="78" x2="90" y2="78" stroke="#c0a882" strokeWidth="2" opacity={0.4} />
      {/* Stem */}
      <motion.line x1="50" y1="78" x2="50" y2="55"
        stroke="#6b7c5c" strokeWidth="3" strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={active ? { pathLength: 1 } : { pathLength: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      />
      {/* Left leaf */}
      <motion.path d="M50 65 Q35 58 30 50 Q38 52 50 60 Z"
        fill="#6b7c5c"
        initial={{ scale: 0, opacity: 0 }}
        animate={active ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
        transition={{ delay: 0.4, duration: 0.4 }}
        style={{ transformOrigin: '50px 60px' }}
      />
      {/* Right leaf */}
      <motion.path d="M50 65 Q65 58 70 50 Q62 52 50 60 Z"
        fill="#6b7c5c"
        initial={{ scale: 0, opacity: 0 }}
        animate={active ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
        transition={{ delay: 0.5, duration: 0.4 }}
        style={{ transformOrigin: '50px 60px' }}
      />
      {/* Tip */}
      <motion.ellipse cx="50" cy="54" rx="3" ry="4" fill="#3d5a3e"
        initial={{ scale: 0 }} animate={active ? { scale: 1 } : { scale: 0 }}
        transition={{ delay: 0.6, duration: 0.3 }}
        style={{ transformOrigin: '50px 54px' }}
      />
    </motion.svg>
  )
}

function SmallTree({ active }: { active: boolean }) {
  return (
    <motion.svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
      <motion.line x1="10" y1="85" x2="90" y2="85" stroke="#c0a882" strokeWidth="2" opacity={0.4} />
      {/* Trunk */}
      <motion.rect x="46" y="65" width="8" height="22" rx="2" fill="#7a4e3b"
        initial={{ scaleY: 0 }} animate={active ? { scaleY: 1 } : { scaleY: 0 }}
        transition={{ duration: 0.4 }}
        style={{ transformOrigin: '50px 87px' }}
      />
      {/* Canopy layers */}
      <motion.polygon points="50,25 70,60 30,60"
        fill="#e3630d" opacity={0.85}
        initial={{ scale: 0, opacity: 0 }}
        animate={active ? { scale: 1, opacity: 0.85 } : { scale: 0, opacity: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        style={{ transformOrigin: '50px 50px' }}
      />
      <motion.polygon points="50,15 74,55 26,55"
        fill="#f59940" opacity={0.7}
        initial={{ scale: 0, opacity: 0 }}
        animate={active ? { scale: 1, opacity: 0.7 } : { scale: 0, opacity: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        style={{ transformOrigin: '50px 40px' }}
      />
      <motion.polygon points="50,8 66,42 34,42"
        fill="#d4a017" opacity={0.8}
        initial={{ scale: 0, opacity: 0 }}
        animate={active ? { scale: 1, opacity: 0.8 } : { scale: 0, opacity: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        style={{ transformOrigin: '50px 28px' }}
      />
    </motion.svg>
  )
}

function FullTree({ active }: { active: boolean }) {
  return (
    <motion.svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
      <motion.line x1="10" y1="90" x2="90" y2="90" stroke="#c0a882" strokeWidth="2" opacity={0.4} />
      {/* Trunk */}
      <motion.rect x="44" y="62" width="12" height="30" rx="3" fill="#7a4e3b"
        initial={{ scaleY: 0 }} animate={active ? { scaleY: 1 } : { scaleY: 0 }}
        transition={{ duration: 0.3 }}
        style={{ transformOrigin: '50px 92px' }}
      />
      {/* Wide canopy */}
      <motion.ellipse cx="50" cy="45" rx="35" ry="30"
        fill="#bc4b0d" opacity={0.7}
        initial={{ scale: 0 }} animate={active ? { scale: 1 } : { scale: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        style={{ transformOrigin: '50px 45px' }}
      />
      <motion.ellipse cx="50" cy="38" rx="30" ry="25"
        fill="#e3630d" opacity={0.8}
        initial={{ scale: 0 }} animate={active ? { scale: 1 } : { scale: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        style={{ transformOrigin: '50px 38px' }}
      />
      <motion.ellipse cx="50" cy="30" rx="24" ry="20"
        fill="#f59940" opacity={0.85}
        initial={{ scale: 0 }} animate={active ? { scale: 1 } : { scale: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        style={{ transformOrigin: '50px 30px' }}
      />
      <motion.ellipse cx="50" cy="22" rx="16" ry="14"
        fill="#fcd8b0" opacity={0.7}
        initial={{ scale: 0 }} animate={active ? { scale: 1 } : { scale: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        style={{ transformOrigin: '50px 22px' }}
      />
      {/* Floating leaves */}
      {active && [[75, 45], [28, 38], [80, 30]].map(([cx, cy], i) => (
        <motion.ellipse key={i} cx={cx} cy={cy} rx={4} ry={3}
          fill="#e3630d" opacity={0.8}
          initial={{ opacity: 0, y: 0 }}
          animate={{ opacity: [0, 0.8, 0], y: [0, 15, 30] }}
          transition={{ delay: 0.8 + i * 0.2, duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
        />
      ))}
    </motion.svg>
  )
}

const stages = [
  { icon: Seed, label: 'The Seed', description: 'Every great business starts with an idea — a spark ready to grow.' },
  { icon: Sprout, label: 'First Growth', description: 'We plant the foundation: strategy, design, and clear direction.' },
  { icon: SmallTree, label: 'Taking Shape', description: 'Your digital presence grows stronger, attracting the right audience.' },
  { icon: FullTree, label: 'Full Bloom', description: 'A thriving business — visible, trusted, and ready to harvest results.' },
]

export default function GrowthAnimation() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <div ref={ref} className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
      {stages.map((stage, i) => {
        const Icon = stage.icon
        const active = isInView

        return (
          <motion.div
            key={i}
            className="flex flex-col items-center text-center gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ delay: i * 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Stage number */}
            <div className="text-xs font-body font-medium tracking-widest uppercase"
              style={{ color: '#e3630d' }}>
              0{i + 1}
            </div>

            {/* Icon container */}
            <div className="relative w-24 h-24 md:w-28 md:h-28">
              <div className="absolute inset-0 rounded-full"
                style={{ background: '#fff8f1', border: '1.5px solid #fcd8b0' }} />
              <div className="absolute inset-3">
                <Icon active={active && true} />
              </div>
            </div>

            {/* Connector arrow (not last) */}
            {i < stages.length - 1 && (
              <div className="hidden md:block absolute" />
            )}

            <div>
              <h4 className="font-display text-lg font-semibold mb-1" style={{ color: '#1a1210' }}>
                {stage.label}
              </h4>
              <p className="text-sm font-body leading-relaxed" style={{ color: '#6b5c52' }}>
                {stage.description}
              </p>
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}
