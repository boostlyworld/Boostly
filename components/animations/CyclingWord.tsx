'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const WORDS = ['Scale', 'Elevate', 'Flourish', 'Grow', 'Accelerate']

export default function CyclingWord() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % WORDS.length)
    }, 2200)
    return () => clearInterval(interval)
  }, [])

  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={WORDS[index]}
        className="text-gradient-autumn italic"
        initial={{ opacity: 0, filter: 'blur(6px)' }}
        animate={{ opacity: 1, filter: 'blur(0px)' }}
        exit={{ opacity: 0, filter: 'blur(4px)' }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        style={{
          display: 'inline',
          whiteSpace: 'nowrap',
          padding: '0 0.08em',
        }}
      >
        {WORDS[index]}
      </motion.span>
    </AnimatePresence>
  )
}