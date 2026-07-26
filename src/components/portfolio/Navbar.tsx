'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { profile } from '@/data/profile'
import { navLinks } from '@/data/socials'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Floating pill navbar */}
      <motion.nav
        className="fixed top-6 left-1/2 -translate-x-1/2 z-50"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1], delay: 0.1 }}
      >
        <div
          className="flex items-center justify-between bg-[#111] rounded-full px-6 py-3 w-[320px] md:w-[360px]"
          style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.15)' }}
        >
          <span
            className="text-white font-bold text-base tracking-tight select-none"
            style={{ fontFamily: 'var(--font-archivo), Archivo, sans-serif' }}
          >
            {profile.firstName}
          </span>

          <button
            onClick={() => setIsOpen(true)}
            className="bg-white text-black rounded-lg px-2.5 py-1.5 flex items-center justify-center hover:bg-gray-100 transition-colors"
            aria-label="Open menu"
          >
            <span className="font-bold text-sm leading-none select-none">•••</span>
          </button>
        </div>
      </motion.nav>

      {/* Fullscreen overlay menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-[#111] flex flex-col justify-center items-start px-6 sm:px-12 md:px-20 lg:px-32"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
          >
            {/* Close button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 sm:top-8 sm:right-8 md:top-10 md:right-10 w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
              aria-label="Close menu"
            >
              <X size={24} />
            </button>

            {/* Nav links */}
            <motion.div
              className="flex flex-col gap-2"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.08,
                    delayChildren: 0.15,
                  },
                },
              }}
            >
              {navLinks.map((link) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium tracking-tight hover:text-white/70 transition-colors"
                  style={{
                    fontFamily:
                      'var(--font-archivo), Archivo, sans-serif',
                  }}
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: 0.6,
                        ease: [0.25, 1, 0.5, 1],
                      },
                    },
                  }}
                >
                  {link.label}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
