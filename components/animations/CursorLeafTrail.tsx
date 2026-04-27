'use client'

import { useEffect, useRef, useState } from 'react'

interface LeafParticle {
  id: number
  x: number
  y: number
  rotation: number
  color: string
  size: number
  opacity: number
  vx: number
  vy: number
  life: number
  maxLife: number
}

const LEAF_COLORS = [
  '#e3630d', '#f59940', '#d4a017', '#b5451b', '#c47c2a', '#f9bc79'
]

const LEAF_PATHS = [
  'M10 0 C19 5, 20 14, 13 21 L10 27 L7 21 C0 14, 1 5, 10 0 Z',
  'M10 0 C18 4, 20 12, 14 20 L10 26 L6 20 C0 12, 2 4, 10 0 Z',
  'M10 2 C16 0, 20 8, 18 16 C16 22, 10 24, 10 24 C10 24, 4 22, 2 16 C0 8, 4 0, 10 2 Z',
]

let idCounter = 0

export default function CursorLeafTrail() {
  const [leaves, setLeaves] = useState<LeafParticle[]>([])
  const mousePos = useRef({ x: -100, y: -100 })
  const lastEmit = useRef(0)
  const animRef = useRef<number>()
  const leavesRef = useRef<LeafParticle[]>([])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY }

      const now = Date.now()
      // Emit a new leaf every 40ms for consistent trail
      if (now - lastEmit.current > 40) {
        lastEmit.current = now

        const newLeaf: LeafParticle = {
          id: idCounter++,
          x: e.clientX,
          y: e.clientY,
          rotation: Math.random() * 360,
          color: LEAF_COLORS[Math.floor(Math.random() * LEAF_COLORS.length)],
          size: Math.random() * 8 + 10,
          opacity: 0.9,
          vx: (Math.random() - 0.5) * 2.5,
          vy: Math.random() * 1.5 + 0.8,
          life: 0,
          maxLife: 55 + Math.floor(Math.random() * 25),
        }

        leavesRef.current = [...leavesRef.current, newLeaf]
      }
    }

    const animate = () => {
      leavesRef.current = leavesRef.current
        .map(leaf => ({
          ...leaf,
          x: leaf.x + leaf.vx,
          y: leaf.y + leaf.vy,
          rotation: leaf.rotation + 3.5,
          vy: leaf.vy + 0.06, // gentle gravity
          vx: leaf.vx * 0.98, // slight drag
          life: leaf.life + 1,
          opacity: Math.max(0, 0.9 - (leaf.life / leaf.maxLife) * 0.9),
        }))
        .filter(leaf => leaf.life < leaf.maxLife)

      setLeaves([...leavesRef.current])
      animRef.current = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    animRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      if (animRef.current) cancelAnimationFrame(animRef.current)
    }
  }, [])

  return (
    <div
      className="fixed inset-0 pointer-events-none z-[9998]"
      aria-hidden="true"
    >
      <svg
        className="absolute inset-0 w-full h-full overflow-visible"
        style={{ position: 'fixed' }}
      >
        {leaves.map(leaf => (
          <g
            key={leaf.id}
            transform={`translate(${leaf.x}, ${leaf.y}) rotate(${leaf.rotation}, ${leaf.size / 2}, ${leaf.size * 0.65})`}
            opacity={leaf.opacity}
          >
            <svg
              x={-leaf.size / 2}
              y={-leaf.size * 0.65}
              width={leaf.size}
              height={leaf.size * 1.35}
              viewBox="0 0 20 27"
              overflow="visible"
            >
              <path
                d={LEAF_PATHS[Math.floor(leaf.id % LEAF_PATHS.length)]}
                fill={leaf.color}
              />
              <line
                x1="10" y1="2" x2="10" y2="25"
                stroke={leaf.color}
                strokeWidth="0.8"
                opacity={0.4}
                style={{ filter: 'brightness(0.6)' }}
              />
            </svg>
          </g>
        ))}
      </svg>
    </div>
  )
}
