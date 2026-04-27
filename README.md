# 🌳 Boostly — Premium Web Agency Website

A high-end, fully animated web agency website built with **Next.js 14**, **Tailwind CSS**, and **Framer Motion**.

## ✨ Features

- **Autumn leaf intro animation** — full-screen reveal as leaves blow across the screen
- **Hero section** with animated autumn tree, falling leaves, and floating stat cards
- **Growth story section** — seed to tree animation triggered on scroll
- **Strong presence section** — wind leaves, parallax, progress bars, dark theme
- **Portfolio grid** — hover-animated project cards with metrics
- **Testimonials slider** — animated with direction awareness
- **Final CTA / Harvest** — warm gradient with falling leaves
- **Sticky Navbar** — glass morphism on scroll, mobile hamburger menu
- **Footer** — full link grid with social icons

## 🛠 Tech Stack

| Tech | Purpose |
|------|---------|
| Next.js 14 (App Router) | Framework |
| Tailwind CSS | Styling |
| Framer Motion | All animations |
| Lucide React | Icons |

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
boostly/
├── app/
│   ├── layout.tsx          # Root layout with fonts & metadata
│   ├── page.tsx            # Main page — assembles all sections
│   └── globals.css         # Design tokens, animations, global styles
├── components/
│   ├── animations/
│   │   ├── IntroAnimation.tsx   # Full-screen leaf reveal intro
│   │   ├── FallingLeaves.tsx    # Ambient falling leaf component
│   │   ├── AutumnTree.tsx       # SVG autumn tree illustration
│   │   └── GrowthAnimation.tsx  # Seed → sprout → tree sequence
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── GrowthSection.tsx
│   │   ├── PresenceSection.tsx  # Dark section with wind leaves
│   │   ├── PortfolioSection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   └── CTASection.tsx       # Harvest / final CTA
│   └── ui/
│       ├── Navbar.tsx
│       ├── Footer.tsx
│       └── Button.tsx
├── lib/
│   ├── animations.ts       # Reusable Framer Motion variants
│   └── utils.ts            # cn() utility
├── tailwind.config.js
├── next.config.js
└── tsconfig.json
```

## 🎨 Design System

- **Display font**: Cormorant Garamond (elegant serif)
- **Body font**: DM Sans (clean sans-serif)
- **Primary accent**: `#e3630d` (autumn orange)
- **Secondary**: `#d4a017` (leaf gold), `#b5451b` (rust)
- **Background**: white → warm cream gradient
- **Dark sections**: `#1a1210` (deep bark brown)

## 🧩 Adding Custom Animations (21st.dev)

The animation system is modular. To add animations:

1. Add new variants to `lib/animations.ts`
2. Import and apply them in any section component
3. Use `useInView` or `whileInView` from Framer Motion

```tsx
import { motion } from 'framer-motion'
import { myVariant, viewportOnce } from '@/lib/animations'

<motion.div
  variants={myVariant}
  initial="hidden"
  whileInView="visible"
  viewport={viewportOnce}
>
  ...
</motion.div>
```

## 📦 Deployment

Deploy to Vercel in one click:

```bash
npm run build
```

Or connect your GitHub repo to [Vercel](https://vercel.com) for automatic deployments.
