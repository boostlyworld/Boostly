'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface FloatingLeaf {
  id: number
  startX: number
  size: number
  color: string
  duration: number
  delay: number
  driftX: number
}

const LEAF_COLORS = [
  '#e3630d', '#f59940', '#d4a017', '#c47c2a', '#b5451b',
]

function generateFloatingLeaves(count: number): FloatingLeaf[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    startX: Math.random() * 100,
    size: Math.random() * 16 + 10,
    color: LEAF_COLORS[Math.floor(Math.random() * LEAF_COLORS.length)],
    duration: Math.random() * 8 + 8,
    delay: Math.random() * 12,
    driftX: (Math.random() - 0.5) * 80,
  }))
}

interface FallingLeavesProps {
  count?: number
  className?: string
}

export default function FallingLeaves({ count = 8, className = '' }: FallingLeavesProps) {
  const [leaves] = useState(() => generateFloatingLeaves(count))
  const [mounted, setMounted] = useState(false)

  useEffect(() => { setMounted(true) }, [])

  if (!mounted) return null

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {leaves.map((leaf) => (
        <motion.div
          key={leaf.id}
          className="absolute"
          style={{ left: `${leaf.startX}%`, top: '-5%' }}
          animate={{
            y: ['0vh', '110vh'],
            x: [0, leaf.driftX / 3, leaf.driftX, leaf.driftX * 1.3],
            rotate: [0, 180, 360, 540],
            opacity: [0, 0.8, 0.7, 0.5, 0],
          }}
          transition={{
            duration: leaf.duration,
            delay: leaf.delay,
            repeat: Infinity,
            repeatDelay: Math.random() * 6,
            ease: 'linear',
            opacity: {
              times: [0, 0.05, 0.9, 0.95, 1],
              ease: 'easeInOut',
            },
          }}
        >
          <svg
            width={leaf.size}
            height={leaf.size * 1.3}
            viewBox="0 0 20 26"
          >
            <path
              d="M10 0 C18 4, 20 12, 14 20 L10 26 L6 20 C0 12, 2 4, 10 0 Z"
              fill={leaf.color}
              opacity={0.85}
            />
            <line x1="10" y1="2" x2="10" y2="24" stroke={leaf.color} strokeWidth="0.8" opacity={0.4} style={{ filter: 'brightness(0.6)' }} />
          </svg>
        </motion.div>
      ))}
    </div>
  )
}
