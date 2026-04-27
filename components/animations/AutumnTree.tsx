'use client'

import { motion } from 'framer-motion'

export default function AutumnTree({ className = '' }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <motion.svg
        viewBox="0 0 400 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full animate-tree-sway"
        style={{ transformOrigin: '50% 100%' }}
      >
        {/* Ground shadow */}
        <ellipse cx="200" cy="465" rx="80" ry="12" fill="#e3630d" opacity="0.08" />

        {/* Trunk */}
        <path
          d="M185 460 L178 380 L165 310 L172 250 L180 200 L190 170 L200 155 L210 170 L220 200 L228 250 L235 310 L222 380 L215 460 Z"
          fill="#7a4e3b"
        />
        {/* Bark texture */}
        <path d="M190 200 Q200 220 192 250" stroke="#643513" strokeWidth="1.5" fill="none" opacity="0.5" />
        <path d="M205 230 Q210 260 202 290" stroke="#643513" strokeWidth="1.5" fill="none" opacity="0.5" />
        <path d="M188 300 Q195 330 185 360" stroke="#643513" strokeWidth="1.5" fill="none" opacity="0.4" />

        {/* Main roots */}
        <path d="M185 450 Q165 455 145 462 Q135 465 125 468" stroke="#7a4e3b" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M215 450 Q235 455 255 462 Q265 465 275 468" stroke="#7a4e3b" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M195 458 Q190 470 186 480" stroke="#7a4e3b" strokeWidth="4" strokeLinecap="round" fill="none" />

        {/* Branches */}
        <path d="M190 250 Q155 230 130 210 Q115 200 100 188" stroke="#7a4e3b" strokeWidth="8" strokeLinecap="round" fill="none" />
        <path d="M210 250 Q245 230 270 210 Q285 200 300 188" stroke="#7a4e3b" strokeWidth="8" strokeLinecap="round" fill="none" />
        <path d="M185 200 Q165 175 145 155 Q132 142 120 130" stroke="#7a4e3b" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M215 200 Q235 175 255 155 Q268 142 280 130" stroke="#7a4e3b" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M200 175 Q195 145 192 120" stroke="#7a4e3b" strokeWidth="5" strokeLinecap="round" fill="none" />

        {/* Sub-branches */}
        <path d="M130 210 Q118 198 108 188" stroke="#7a4e3b" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M145 200 Q138 182 130 170" stroke="#7a4e3b" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M270 210 Q282 198 292 188" stroke="#7a4e3b" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M255 200 Q262 182 270 170" stroke="#7a4e3b" strokeWidth="3.5" strokeLinecap="round" fill="none" />

        {/* Foliage clusters - back layer (darker) */}
        <ellipse cx="118" cy="175" rx="55" ry="48" fill="#bc4b0d" opacity="0.6" />
        <ellipse cx="282" cy="175" rx="55" ry="48" fill="#bc4b0d" opacity="0.6" />
        <ellipse cx="200" cy="110" rx="62" ry="55" fill="#bc4b0d" opacity="0.6" />

        {/* Foliage clusters - mid layer */}
        <ellipse cx="105" cy="162" rx="52" ry="46" fill="#e3630d" opacity="0.75" />
        <ellipse cx="295" cy="162" rx="52" ry="46" fill="#e3630d" opacity="0.75" />
        <ellipse cx="155" cy="145" rx="58" ry="52" fill="#d4a017" opacity="0.7" />
        <ellipse cx="245" cy="145" rx="58" ry="52" fill="#d4a017" opacity="0.7" />
        <ellipse cx="200" cy="95" rx="68" ry="58" fill="#e3630d" opacity="0.8" />

        {/* Foliage clusters - front layer (brightest) */}
        <ellipse cx="120" cy="155" rx="48" ry="42" fill="#f59940" opacity="0.7" />
        <ellipse cx="280" cy="155" rx="48" ry="42" fill="#f59940" opacity="0.7" />
        <ellipse cx="165" cy="130" rx="55" ry="50" fill="#f9bc79" opacity="0.65" />
        <ellipse cx="235" cy="130" rx="55" ry="50" fill="#f9bc79" opacity="0.65" />
        <ellipse cx="200" cy="88" rx="72" ry="60" fill="#f59940" opacity="0.75" />

        {/* Top crown highlights */}
        <ellipse cx="185" cy="72" rx="42" ry="38" fill="#fcd8b0" opacity="0.55" />
        <ellipse cx="220" cy="78" rx="38" ry="34" fill="#fcd8b0" opacity="0.5" />

        {/* Small leaf details scattered */}
        {[
          [95, 148], [310, 148], [170, 58], [230, 62], [140, 95],
          [260, 95], [100, 190], [300, 190],
        ].map(([cx, cy], i) => (
          <motion.ellipse
            key={i}
            cx={cx}
            cy={cy}
            rx={8}
            ry={6}
            fill={['#e3630d', '#f59940', '#d4a017', '#b5451b'][i % 4]}
            opacity={0.9}
            animate={{ y: [0, -3, 0], rotate: [0, 5, 0] }}
            transition={{
              duration: 3 + i * 0.4,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.3,
            }}
            style={{ transformOrigin: `${cx}px ${cy}px` }}
          />
        ))}
      </motion.svg>
    </div>
  )
}
