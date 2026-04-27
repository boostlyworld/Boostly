'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Leaf {
  id: number
  x: number
  y: number
  size: number
  color: string
  rotation: number
  speed: number
  delay: number
  shape: number
}

const LEAF_COLORS = [
  '#e3630d', '#f59940', '#d4a017', '#c47c2a',
  '#b5451b', '#f9bc79', '#e8902a', '#cc5500',
]

function generateLeaves(count: number): Leaf[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 110 - 5,
    y: Math.random() * 110 - 10,
    size: Math.random() * 28 + 14,
    color: LEAF_COLORS[Math.floor(Math.random() * LEAF_COLORS.length)],
    rotation: Math.random() * 360,
    speed: Math.random() * 0.6 + 0.5,
    delay: Math.random() * 0.8,
    shape: Math.floor(Math.random() * 3),
  }))
}

function LeafSVG({ leaf }: { leaf: Leaf }) {
  const shapes = [
    // Rounded maple-like leaf
    `M ${leaf.size / 2} 0 C ${leaf.size * 0.8} ${leaf.size * 0.2}, ${leaf.size} ${leaf.size * 0.5}, ${leaf.size * 0.6} ${leaf.size * 0.8} L ${leaf.size / 2} ${leaf.size} L ${leaf.size * 0.4} ${leaf.size * 0.8} C 0 ${leaf.size * 0.5}, ${leaf.size * 0.2} ${leaf.size * 0.2}, ${leaf.size / 2} 0 Z`,
    // Elliptical leaf
    `M ${leaf.size / 2} 0 Q ${leaf.size} ${leaf.size / 4} ${leaf.size} ${leaf.size / 2} Q ${leaf.size} ${leaf.size * 0.75} ${leaf.size / 2} ${leaf.size} Q 0 ${leaf.size * 0.75} 0 ${leaf.size / 2} Q 0 ${leaf.size / 4} ${leaf.size / 2} 0 Z`,
    // Simple teardrop
    `M ${leaf.size / 2} 0 C ${leaf.size * 0.9} ${leaf.size * 0.1}, ${leaf.size * 0.9} ${leaf.size * 0.7}, ${leaf.size / 2} ${leaf.size} C ${leaf.size * 0.1} ${leaf.size * 0.7}, ${leaf.size * 0.1} ${leaf.size * 0.1}, ${leaf.size / 2} 0 Z`,
  ]

  return (
    <svg
      width={leaf.size}
      height={leaf.size}
      viewBox={`0 0 ${leaf.size} ${leaf.size}`}
      style={{ display: 'block' }}
    >
      <path d={shapes[leaf.shape]} fill={leaf.color} opacity={0.88} />
      <line
        x1={leaf.size / 2}
        y1={leaf.size * 0.1}
        x2={leaf.size / 2}
        y2={leaf.size * 0.9}
        stroke={leaf.color}
        strokeWidth="0.8"
        opacity={0.4}
        style={{ filter: 'brightness(0.7)' }}
      />
    </svg>
  )
}

interface IntroAnimationProps {
  onComplete: () => void
}

export default function IntroAnimation({ onComplete }: IntroAnimationProps) {
  const [phase, setPhase] = useState<'leaves' | 'reveal' | 'done'>('leaves')
  const [leaves] = useState(() => generateLeaves(55))

  useEffect(() => {
    // After 1.6s, start the curtain wipe (700ms duration)
    const t1 = setTimeout(() => setPhase('reveal'), 1600)
    // Fire onComplete at 2200ms — just as the wipe finishes,
    // so the site fades in seamlessly underneath it
    const t2 = setTimeout(() => {
      setPhase('done')
      onComplete()
    }, 2250)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [onComplete])

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[9999] overflow-hidden"
          style={{ background: '#fff8f1' }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: 'easeInOut' }}
        >
          {/* Centered brand mark */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="text-center"
            >
              <div
                className="text-6xl md:text-7xl font-display font-semibold"
                style={{ color: '#1a1210', letterSpacing: '-0.02em' }}
              >
                Boostly
              </div>
              <div
                className="text-sm font-body mt-2 tracking-widest uppercase"
                style={{ color: '#e3630d' }}
              >
                Web Agency
              </div>
            </motion.div>
          </div>

          {/* Flying leaves across the screen */}
          {leaves.map((leaf) => (
            <motion.div
              key={leaf.id}
              className="absolute pointer-events-none"
              style={{ top: `${leaf.y}%`, left: '-8%' }}
              initial={{ x: 0, rotate: leaf.rotation, opacity: 0 }}
              animate={{
                x: `${115 + leaf.x}vw`,
                y: [0, -30, 20, -15, 10],
                rotate: leaf.rotation + 480 + Math.random() * 240,
                opacity: [0, 0.9, 0.9, 0.7, 0],
              }}
              transition={{
                duration: leaf.speed * 1.5 + 0.6,
                delay: leaf.delay,
                ease: 'linear',
                y: {
                  duration: leaf.speed * 1.5 + 0.6,
                  ease: 'easeInOut',
                  times: [0, 0.25, 0.5, 0.75, 1],
                },
              }}
            >
              <LeafSVG leaf={leaf} />
            </motion.div>
          ))}

          {/* Curtain reveal - wipe from left to right */}
          {phase === 'reveal' && (
            <motion.div
              className="absolute inset-0"
              style={{ background: '#ffffff', transformOrigin: 'left center' }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
