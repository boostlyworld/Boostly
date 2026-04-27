'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import IntroAnimation from '@/components/animations/IntroAnimation'
import CursorLeafTrail from '@/components/animations/CursorLeafTrail'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'
import HeroSection from '@/components/sections/HeroSection'
import ServicesSection from '@/components/sections/ServicesSection'
import GrowthSection from '@/components/sections/GrowthSection'
import PresenceSection from '@/components/sections/PresenceSection'
import PortfolioSection from '@/components/sections/PortfolioSection'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import CTASection from '@/components/sections/CTASection'

export default function HomePage() {
  const [introComplete, setIntroComplete] = useState(false)

  return (
    <>
      {/* Only render intro while it hasn't completed — unmounts entirely after */}
      {!introComplete && (
        <IntroAnimation onComplete={() => setIntroComplete(true)} />
      )}

      {/* Site is hidden with CSS until intro done — no AnimatePresence overlap */}
      {introComplete && (
        <>
          <CursorLeafTrail />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <Navbar />
            <main>
              <HeroSection />
              <ServicesSection />
              <GrowthSection />
              <PresenceSection />
              <PortfolioSection />
              <TestimonialsSection />
              <CTASection />
            </main>
            <Footer />
          </motion.div>
        </>
      )}
    </>
  )
}

