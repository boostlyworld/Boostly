'use client'

import { motion } from 'framer-motion'
import { fadeUp, viewportOnce } from '@/lib/animations'
import { Twitter, Linkedin, Instagram, Github } from 'lucide-react'

const footerLinks = {
  Services: ['Web Design', 'Development', 'SEO & Growth', 'Branding', 'Consulting'],
  Company: ['About Us', 'Portfolio', 'Careers', 'Blog', 'Press'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
}

const socials = [
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Github, href: '#', label: 'GitHub' },
]

export default function Footer() {
  return (
    <footer style={{ background: '#1a1210' }} className="text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Top */}
        <div className="py-16 md:py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-8 h-8">
                  <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
                    <rect x="14" y="20" width="4" height="10" rx="1" fill="#7a4e3b" />
                    <ellipse cx="16" cy="18" rx="12" ry="10" fill="#e3630d" opacity={0.85} />
                    <ellipse cx="16" cy="12" rx="9" ry="8" fill="#f59940" />
                    <ellipse cx="16" cy="7" rx="5.5" ry="5" fill="#fcd8b0" opacity={0.9} />
                  </svg>
                </div>
                <span className="font-display text-2xl font-semibold" style={{ color: '#fff' }}>
                  Boostly
                </span>
              </div>
              <p className="font-body text-sm leading-relaxed mb-6 max-w-xs" style={{ color: 'rgba(255,255,255,0.55)' }}>
                We craft digital experiences that grow businesses — from seed to full bloom. Strategy, design, and development under one roof.
              </p>
              {/* Socials */}
              <div className="flex items-center gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110"
                    style={{ background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.6)' }}
                  >
                    <s.icon size={15} />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links], i) => (
            <motion.div
              key={category}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              transition={{ delay: i * 0.1 }}
            >
              <h4 className="font-body text-xs font-semibold tracking-widest uppercase mb-5"
                style={{ color: '#e3630d' }}>
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-body text-sm transition-colors duration-200 hover:text-white"
                      style={{ color: 'rgba(255,255,255,0.5)' }}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom */}
        <div
          className="py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-body"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.3)' }}
        >
          <span>© {new Date().getFullYear()} Boostly. All rights reserved.</span>
          <span>
            Crafted with{' '}
            <span style={{ color: '#e3630d' }}>♥</span>
            {' '}for growing businesses.
          </span>
        </div>
      </div>
    </footer>
  )
}
