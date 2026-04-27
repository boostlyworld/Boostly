'use client'

import { motion } from 'framer-motion'

export default function RealisticTree({ className = '' }: { className?: string }) {
  return (
    <div className={`relative select-none ${className}`}>
      <motion.svg
        viewBox="0 0 520 620"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        style={{ transformOrigin: '50% 100%' }}
        animate={{ rotate: [-0.4, 0.4, -0.4] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* ── Ground shadow ── */}
        <ellipse cx="260" cy="608" rx="110" ry="10" fill="#c47c2a" opacity="0.12" />

        {/* ── Root flares ── */}
        <path d="M238 590 Q220 595 198 602 Q184 607 168 610" stroke="#5c3a1e" strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.85"/>
        <path d="M255 595 Q248 605 243 616" stroke="#5c3a1e" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.75"/>
        <path d="M275 590 Q295 596 316 603 Q330 608 344 612" stroke="#5c3a1e" strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.85"/>
        <path d="M265 598 Q270 610 272 620" stroke="#5c3a1e" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.6"/>
        {/* secondary roots */}
        <path d="M198 602 Q182 608 166 615" stroke="#5c3a1e" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.5"/>
        <path d="M316 603 Q332 609 348 616" stroke="#5c3a1e" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.5"/>

        {/* ── Main trunk ── */}
        {/* dark back */}
        <path d="M238 588 C234 540 228 490 222 440 C216 390 212 340 215 290 C218 240 222 200 232 165 C240 138 250 118 260 105"
          stroke="#3d2010" strokeWidth="34" strokeLinecap="round" fill="none" opacity="0.9"/>
        {/* mid tone */}
        <path d="M238 588 C234 540 228 490 222 440 C216 390 212 340 215 290 C218 240 222 200 232 165 C240 138 250 118 260 105"
          stroke="#6b3c1a" strokeWidth="26" strokeLinecap="round" fill="none" />
        {/* light highlight strip */}
        <path d="M244 575 C242 530 238 480 234 430 C230 380 228 330 230 282 C233 234 237 194 246 160 C253 135 259 116 265 104"
          stroke="#8b5230" strokeWidth="10" strokeLinecap="round" fill="none" opacity="0.55"/>
        {/* subtle texture cracks */}
        <path d="M230 480 Q236 470 228 455" stroke="#3d2010" strokeWidth="2" fill="none" opacity="0.4"/>
        <path d="M226 390 Q234 378 226 362" stroke="#3d2010" strokeWidth="2" fill="none" opacity="0.35"/>
        <path d="M220 310 Q228 298 222 284" stroke="#3d2010" strokeWidth="1.5" fill="none" opacity="0.3"/>
        <path d="M232 235 Q238 224 233 212" stroke="#3d2010" strokeWidth="1.5" fill="none" opacity="0.3"/>

        {/* ── Major branches ── */}
        {/* Left low branch */}
        <path d="M222 440 C200 425 175 410 148 392 C128 378 108 362 90 348"
          stroke="#3d2010" strokeWidth="16" strokeLinecap="round" fill="none" opacity="0.85"/>
        <path d="M222 440 C200 425 175 410 148 392 C128 378 108 362 90 348"
          stroke="#6b3c1a" strokeWidth="11" strokeLinecap="round" fill="none"/>
        <path d="M90 348 C76 338 62 326 50 316" stroke="#6b3c1a" strokeWidth="7" strokeLinecap="round" fill="none"/>
        <path d="M130 374 C118 355 108 334 100 316" stroke="#6b3c1a" strokeWidth="6" strokeLinecap="round" fill="none"/>

        {/* Right low branch */}
        <path d="M215 410 C240 392 268 374 296 356 C318 340 340 326 364 314"
          stroke="#3d2010" strokeWidth="15" strokeLinecap="round" fill="none" opacity="0.85"/>
        <path d="M215 410 C240 392 268 374 296 356 C318 340 340 326 364 314"
          stroke="#6b3c1a" strokeWidth="10" strokeLinecap="round" fill="none"/>
        <path d="M364 314 C382 302 400 290 416 278" stroke="#6b3c1a" strokeWidth="6" strokeLinecap="round" fill="none"/>
        <path d="M328 334 C340 314 348 292 350 272" stroke="#6b3c1a" strokeWidth="5" strokeLinecap="round" fill="none"/>

        {/* Left mid branch */}
        <path d="M225 340 C204 322 180 304 155 284 C136 268 116 250 96 232"
          stroke="#3d2010" strokeWidth="13" strokeLinecap="round" fill="none" opacity="0.8"/>
        <path d="M225 340 C204 322 180 304 155 284 C136 268 116 250 96 232"
          stroke="#6b3c1a" strokeWidth="9" strokeLinecap="round" fill="none"/>
        <path d="M96 232 C80 218 65 202 52 186" stroke="#6b3c1a" strokeWidth="5" strokeLinecap="round" fill="none"/>
        <path d="M138 268 C126 248 118 225 116 204" stroke="#6b3c1a" strokeWidth="5" strokeLinecap="round" fill="none"/>

        {/* Right mid branch */}
        <path d="M220 300 C244 280 272 258 300 238 C322 220 346 202 370 184"
          stroke="#3d2010" strokeWidth="12" strokeLinecap="round" fill="none" opacity="0.8"/>
        <path d="M220 300 C244 280 272 258 300 238 C322 220 346 202 370 184"
          stroke="#6b3c1a" strokeWidth="8" strokeLinecap="round" fill="none"/>
        <path d="M370 184 C388 170 406 156 420 142" stroke="#6b3c1a" strokeWidth="5" strokeLinecap="round" fill="none"/>
        <path d="M336 210 C346 190 350 168 346 148" stroke="#6b3c1a" strokeWidth="4" strokeLinecap="round" fill="none"/>

        {/* Upper left branch */}
        <path d="M235 235 C216 215 194 194 170 172 C150 154 128 136 106 118"
          stroke="#5c3a1e" strokeWidth="10" strokeLinecap="round" fill="none"/>
        <path d="M106 118 C90 104 74 90 60 76" stroke="#5c3a1e" strokeWidth="6" strokeLinecap="round" fill="none"/>
        <path d="M148 158 C136 138 126 116 122 94" stroke="#5c3a1e" strokeWidth="5" strokeLinecap="round" fill="none"/>

        {/* Upper right branch */}
        <path d="M240 195 C260 174 284 152 308 130 C328 112 350 94 372 76"
          stroke="#5c3a1e" strokeWidth="10" strokeLinecap="round" fill="none"/>
        <path d="M372 76 C388 62 404 48 418 34" stroke="#5c3a1e" strokeWidth="5" strokeLinecap="round" fill="none"/>
        <path d="M336 106 C344 86 346 64 340 44" stroke="#5c3a1e" strokeWidth="4" strokeLinecap="round" fill="none"/>

        {/* Central upper branch */}
        <path d="M248 160 C252 130 256 98 258 68 C260 44 260 24 260 6"
          stroke="#5c3a1e" strokeWidth="9" strokeLinecap="round" fill="none"/>
        <path d="M258 68 C244 52 228 36 212 22" stroke="#5c3a1e" strokeWidth="4" strokeLinecap="round" fill="none"/>
        <path d="M258 68 C272 50 288 34 304 20" stroke="#5c3a1e" strokeWidth="4" strokeLinecap="round" fill="none"/>

        {/* ── Foliage — layered depth ── */}
        {/* Outermost diffuse halo */}
        <ellipse cx="188" cy="295" rx="90" ry="72" fill="#8b2e0a" opacity="0.18"/>
        <ellipse cx="330" cy="270" rx="88" ry="70" fill="#8b2e0a" opacity="0.18"/>
        <ellipse cx="135" cy="195" rx="78" ry="64" fill="#8b2e0a" opacity="0.16"/>
        <ellipse cx="375" cy="175" rx="78" ry="62" fill="#8b2e0a" opacity="0.16"/>
        <ellipse cx="260" cy="120" rx="94" ry="78" fill="#8b2e0a" opacity="0.18"/>

        {/* Deep shadow masses */}
        <ellipse cx="175" cy="305" rx="78" ry="60" fill="#7a2808" opacity="0.55"/>
        <ellipse cx="340" cy="278" rx="76" ry="58" fill="#7a2808" opacity="0.52"/>
        <ellipse cx="118" cy="200" rx="68" ry="55" fill="#7a2808" opacity="0.50"/>
        <ellipse cx="390" cy="180" rx="66" ry="52" fill="#7a2808" opacity="0.50"/>
        <ellipse cx="255" cy="118" rx="86" ry="70" fill="#7a2808" opacity="0.52"/>
        <ellipse cx="200" cy="175" rx="70" ry="56" fill="#7a2808" opacity="0.45"/>
        <ellipse cx="316" cy="195" rx="68" ry="54" fill="#7a2808" opacity="0.45"/>

        {/* Mid canopy - rust tones */}
        <ellipse cx="168" cy="296" rx="70" ry="55" fill="#b5451b" opacity="0.82"/>
        <ellipse cx="330" cy="268" rx="68" ry="53" fill="#b5451b" opacity="0.80"/>
        <ellipse cx="108" cy="193" rx="60" ry="48" fill="#b5451b" opacity="0.78"/>
        <ellipse cx="388" cy="172" rx="60" ry="47" fill="#b5451b" opacity="0.78"/>
        <ellipse cx="250" cy="112" rx="78" ry="63" fill="#b5451b" opacity="0.80"/>
        <ellipse cx="196" cy="170" rx="62" ry="49" fill="#b5451b" opacity="0.72"/>
        <ellipse cx="312" cy="188" rx="60" ry="47" fill="#b5451b" opacity="0.72"/>
        <ellipse cx="148" cy="260" rx="56" ry="44" fill="#b5451b" opacity="0.68"/>
        <ellipse cx="368" cy="240" rx="55" ry="43" fill="#b5451b" opacity="0.68"/>

        {/* Main canopy - autumn orange */}
        <ellipse cx="158" cy="284" rx="62" ry="48" fill="#d4500f" opacity="0.88"/>
        <ellipse cx="320" cy="256" rx="60" ry="46" fill="#d4500f" opacity="0.86"/>
        <ellipse cx="100" cy="182" rx="54" ry="43" fill="#d4500f" opacity="0.84"/>
        <ellipse cx="396" cy="162" rx="52" ry="42" fill="#d4500f" opacity="0.84"/>
        <ellipse cx="244" cy="100" rx="72" ry="57" fill="#d4500f" opacity="0.86"/>
        <ellipse cx="188" cy="157" rx="55" ry="44" fill="#d4500f" opacity="0.80"/>
        <ellipse cx="308" cy="175" rx="54" ry="43" fill="#d4500f" opacity="0.80"/>
        <ellipse cx="140" cy="246" rx="50" ry="39" fill="#d4500f" opacity="0.76"/>
        <ellipse cx="374" cy="228" rx="49" ry="38" fill="#d4500f" opacity="0.76"/>
        <ellipse cx="226" cy="220" rx="58" ry="46" fill="#d4500f" opacity="0.78"/>
        <ellipse cx="286" cy="228" rx="56" ry="44" fill="#d4500f" opacity="0.78"/>

        {/* Bright highlight clusters */}
        <ellipse cx="145" cy="270" rx="52" ry="40" fill="#e3630d" opacity="0.90"/>
        <ellipse cx="308" cy="244" rx="50" ry="38" fill="#e3630d" opacity="0.88"/>
        <ellipse cx="88" cy="170" rx="46" ry="37" fill="#e3630d" opacity="0.86"/>
        <ellipse cx="404" cy="150" rx="44" ry="36" fill="#e3630d" opacity="0.86"/>
        <ellipse cx="235" cy="88" rx="64" ry="51" fill="#e3630d" opacity="0.88"/>
        <ellipse cx="177" cy="143" rx="48" ry="37" fill="#e3630d" opacity="0.84"/>
        <ellipse cx="300" cy="160" rx="46" ry="36" fill="#e3630d" opacity="0.84"/>
        <ellipse cx="220" cy="205" rx="50" ry="40" fill="#e3630d" opacity="0.82"/>
        <ellipse cx="280" cy="214" rx="48" ry="38" fill="#e3630d" opacity="0.82"/>

        {/* Warm amber mid tones */}
        <ellipse cx="130" cy="252" rx="44" ry="34" fill="#f07820" opacity="0.80"/>
        <ellipse cx="290" cy="228" rx="43" ry="33" fill="#f07820" opacity="0.78"/>
        <ellipse cx="174" cy="130" rx="42" ry="33" fill="#f07820" opacity="0.76"/>
        <ellipse cx="295" cy="148" rx="40" ry="32" fill="#f07820" opacity="0.76"/>
        <ellipse cx="224" cy="74" rx="56" ry="44" fill="#f07820" opacity="0.80"/>
        <ellipse cx="252" cy="192" rx="48" ry="37" fill="#f07820" opacity="0.78"/>

        {/* Gold accent pops */}
        <ellipse cx="118" cy="238" rx="36" ry="28" fill="#f59940" opacity="0.82"/>
        <ellipse cx="274" cy="212" rx="35" ry="27" fill="#f59940" opacity="0.80"/>
        <ellipse cx="162" cy="118" rx="34" ry="26" fill="#f59940" opacity="0.78"/>
        <ellipse cx="284" cy="136" rx="33" ry="25" fill="#f59940" opacity="0.78"/>
        <ellipse cx="212" cy="60" rx="48" ry="37" fill="#f59940" opacity="0.82"/>
        <ellipse cx="240" cy="175" rx="40" ry="31" fill="#f59940" opacity="0.78"/>
        <ellipse cx="290" cy="195" rx="38" ry="30" fill="#f59940" opacity="0.76"/>

        {/* Bright tips and sunlit edges */}
        <ellipse cx="106" cy="222" rx="28" ry="22" fill="#f9bc79" opacity="0.72"/>
        <ellipse cx="258" cy="196" rx="27" ry="21" fill="#f9bc79" opacity="0.70"/>
        <ellipse cx="150" cy="104" rx="26" ry="20" fill="#f9bc79" opacity="0.68"/>
        <ellipse cx="272" cy="124" rx="26" ry="20" fill="#f9bc79" opacity="0.68"/>
        <ellipse cx="200" cy="46" rx="38" ry="29" fill="#f9bc79" opacity="0.72"/>
        <ellipse cx="228" cy="158" rx="32" ry="25" fill="#f9bc79" opacity="0.66"/>

        {/* Crown peak — brightest */}
        <ellipse cx="192" cy="36" rx="28" ry="22" fill="#fcd8b0" opacity="0.62"/>
        <ellipse cx="260" cy="22" rx="32" ry="25" fill="#fcd8b0" opacity="0.58"/>
        <ellipse cx="316" cy="42" rx="24" ry="19" fill="#fcd8b0" opacity="0.55"/>

        {/* ── Loose detached leaves ── */}
        {[
          { cx: 68, cy: 148, r: 6, c: '#e3630d', delay: 0 },
          { cx: 428, cy: 130, r: 5, c: '#f59940', delay: 0.5 },
          { cx: 450, cy: 210, r: 7, c: '#d4a017', delay: 1.0 },
          { cx: 40, cy: 240, r: 5, c: '#b5451b', delay: 1.5 },
          { cx: 472, cy: 280, r: 6, c: '#e3630d', delay: 0.8 },
          { cx: 30, cy: 320, r: 4, c: '#f59940', delay: 1.2 },
        ].map((leaf, i) => (
          <motion.ellipse
            key={i}
            cx={leaf.cx} cy={leaf.cy}
            rx={leaf.r} ry={leaf.r * 0.7}
            fill={leaf.c}
            opacity={0.85}
            animate={{ y: [0, 6, -4, 0], rotate: [0, 12, -8, 0], opacity: [0.85, 0.6, 0.85] }}
            transition={{ duration: 4 + i * 0.6, repeat: Infinity, ease: 'easeInOut', delay: leaf.delay }}
            style={{ transformOrigin: `${leaf.cx}px ${leaf.cy}px` }}
          />
        ))}
      </motion.svg>
    </div>
  )
}
