'use client'

import { useState, useRef, useEffect } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { navLinks } from '@/data/socials'
import { profile } from '@/data/profile'
import { useMobilePerf } from '@/hooks/useMobilePerf'

// Desktop: snappier springs for crisp hover interactions
const SPRING = { type: 'spring', stiffness: 480, damping: 38, mass: 0.8 }
const SOFT   = { type: 'spring', stiffness: 360, damping: 32, mass: 0.9 }

// Mobile: lighter springs — fewer physics calculations per frame
const SPRING_MOBILE = { type: 'spring', stiffness: 300, damping: 25, mass: 0.8 }
const SOFT_MOBILE   = { type: 'spring', stiffness: 280, damping: 28, mass: 0.9 }

export default function Navbar() {
  const [hovered, setHovered] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const prefersReducedMotion = useReducedMotion()
  const navRef = useRef<HTMLDivElement>(null)
  const { isMobile } = useMobilePerf()

  // Pick spring config based on device
  const spring = isMobile ? SPRING_MOBILE : SPRING
  const soft = isMobile ? SOFT_MOBILE : SOFT

  // Track the active section based on scroll intersection
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px', // Trigger when section occupies the active middle portion of viewport
      threshold: 0,
    }

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
        }
      })
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)
    
    // Target all sections mapped in navLinks
    navLinks.forEach((link) => {
      const id = link.href.replace('#', '')
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  // Close dropdown on outside click
  useEffect(() => {
    const fn = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', fn)
    return () => document.removeEventListener('mousedown', fn)
  }, [])

  const handleLink = () => {
    setIsOpen(false)
    setHovered(false)
  }

  const handleDotsClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    setIsOpen((v) => !v)
  }

  const pillExpanded = hovered || isOpen

  // Determine navbar theme based on the active section background
  // The '#contact' section has a dark background (bg-[#111]). All other sections are light (bg-[#faf7f3]).
  const isOverDarkBg = activeSection === 'contact'

  // Dynamic values that transition beautifully via Framer Motion's animate prop
  const theme = {
    bg: isOverDarkBg ? 'rgba(250, 247, 243, 0.96)' : 'rgba(10, 10, 10, 0.94)',
    border: isOverDarkBg ? 'rgba(17, 17, 17, 0.12)' : 'rgba(255, 255, 255, 0.09)',
    text: isOverDarkBg ? '#111111' : '#ffffff',
    shadow: isOverDarkBg
      ? '0 8px 32px rgba(17, 17, 17, 0.08), 0 0 0 1px rgba(17, 17, 17, 0.04)'
      : '0 8px 36px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(255, 255, 255, 0.05)',
    
    // Controls/Buttons
    btnBg: 'rgba(17, 17, 17, 0.96)',
    btnBgActive: 'rgba(17, 17, 17, 0.96)',
    btnBorder: 'rgba(255, 255, 255, 0.14)',
    btnIcon: '#ffffff',

    // Dropdown Panel
    dropdownBg: isOverDarkBg ? 'rgba(250, 247, 243, 0.98)' : 'rgba(10, 10, 10, 0.96)',
    dropdownBorder: isOverDarkBg ? 'rgba(17, 17, 17, 0.12)' : 'rgba(255, 255, 255, 0.09)',
    dropdownDivider: isOverDarkBg ? 'rgba(17, 17, 17, 0.08)' : 'rgba(255, 255, 255, 0.07)',
    dropdownShadow: isOverDarkBg
      ? '0 20px 60px rgba(17, 17, 17, 0.12), 0 0 0 1px rgba(17, 17, 17, 0.04)'
      : '0 20px 60px rgba(0, 0, 0, 0.40), 0 0 0 1px rgba(255, 255, 255, 0.05)',

    // Links (Apple-style contrasting buttons: White pills on Black dropdown, Black pills on White dropdown)
    linkBg: isOverDarkBg ? 'rgba(17, 17, 17, 0.96)' : 'rgba(255, 255, 255, 0.96)',
    linkBgHover: isOverDarkBg ? 'rgba(17, 17, 17, 1)' : 'rgba(255, 255, 255, 1)',
    linkBorder: isOverDarkBg ? 'rgba(17, 17, 17, 1)' : 'rgba(255, 255, 255, 1)',
    linkText: isOverDarkBg ? '#ffffff' : '#111111',
    linkIcon: isOverDarkBg ? 'rgba(255, 255, 255, 0.4)' : 'rgba(17, 17, 17, 0.4)',
    linkIconHover: isOverDarkBg ? 'rgba(255, 255, 255, 0.8)' : 'rgba(17, 17, 17, 0.8)',

    // Status Footer
    statusText: isOverDarkBg ? 'rgba(17, 17, 17, 0.45)' : 'rgba(255, 255, 255, 0.38)',
  }

  return (
    <div
      ref={navRef}
      className="fixed z-50"
      style={{
        // Centered with safe-area support for notch/Dynamic Island devices
        top: `max(20px, env(safe-area-inset-top, 20px))`,
        left: '50%',
        transform: 'translateX(-50%)',
      }}
    >
      {/* ── Island shell ── */}
      <motion.div
        initial={{ y: -28, opacity: 0, scale: 0.92 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={prefersReducedMotion ? { duration: 0 } : { ...spring, delay: 0.1 }}
      >
        <motion.div
          onHoverStart={() => setHovered(true)}
          onHoverEnd={() => { if (!isOpen) setHovered(false) }}
          onClick={() => {
            if (isMobile) {
              const nextState = !isOpen
              setIsOpen(nextState)
              setHovered(nextState)
            }
          }}
          animate={{
            width: pillExpanded ? (isMobile ? 220 : 360) : (isMobile ? 116 : 180),
            backgroundColor: theme.bg,
            borderColor: theme.border,
            boxShadow: theme.shadow,
          }}
          transition={prefersReducedMotion ? { duration: 0 } : spring}
          style={{
            height: isMobile ? 48 : 64,
            borderRadius: 9999,
            // Mobile: reduced blur for performance (8px vs 20px)
            backdropFilter: isMobile ? 'blur(8px)' : 'blur(20px)',
            WebkitBackdropFilter: isMobile ? 'blur(8px)' : 'blur(20px)',
            borderWidth: '1px',
            borderStyle: 'solid',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: isMobile ? '0 16px' : '0 24px',
            overflow: 'hidden',
            position: 'relative',
            cursor: 'default',
            // Instant tap response on mobile — eliminates 300ms tap delay
            touchAction: 'manipulation',
          }}
        >
          {/* Brand label */}
          <motion.span
            layout="position"
            animate={{ color: theme.text }}
            transition={prefersReducedMotion ? { duration: 0 } : spring}
            style={{
              fontFamily: 'var(--font-inter), Inter, sans-serif',
              fontWeight: 700,
              fontSize: isMobile ? '0.9rem' : '1.05rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              userSelect: 'none',
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            {profile.firstName}
          </motion.span>

          {/* Three-dots button – fades in when pill expands */}
          <AnimatePresence>
            {pillExpanded && (
              <motion.button
                key="dots-btn"
                initial={{ opacity: 0, scale: 0.6, x: 10 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  x: 0,
                }}
                exit={{ opacity: 0, scale: 0.6, x: 8 }}
                transition={prefersReducedMotion ? { duration: 0 } : { ...spring, delay: 0.05 }}
                onClick={handleDotsClick}
                whileHover={isMobile ? undefined : { scale: 1.12 }}
                whileTap={{ scale: 0.9 }}
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
                style={{
                  // Touch target
                  width: isMobile ? 36 : 44,
                  height: isMobile ? 36 : 44,
                  borderRadius: 9999,
                  background: '#111111',
                  border: '1px solid rgba(255,255,255,0.2)',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  cursor: 'pointer',
                  outline: 'none',
                  marginLeft: 12,
                  touchAction: 'manipulation',
                }}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {isOpen ? (
                    <motion.svg
                      key="x"
                      width="13" height="13" viewBox="0 0 13 13" fill="none"
                      initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                      animate={{ opacity: 1, rotate: 0, scale: 1 }}
                      exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
                      transition={prefersReducedMotion ? { duration: 0 } : spring}
                    >
                      <path d="M1.5 1.5L11.5 11.5M11.5 1.5L1.5 11.5"
                        stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </motion.svg>
                  ) : (
                    <motion.svg
                      key="dots"
                      width="16" height="4" viewBox="0 0 16 4" fill="none"
                      initial={{ opacity: 0, scale: 0.6 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.6 }}
                      transition={prefersReducedMotion ? { duration: 0 } : spring}
                    >
                      <circle cx="2" cy="2" r="2" fill="currentColor"/>
                      <circle cx="8" cy="2" r="2" fill="currentColor"/>
                      <circle cx="14" cy="2" r="2" fill="currentColor"/>
                    </motion.svg>
                  )}
                </AnimatePresence>
              </motion.button>
            )}
          </AnimatePresence>
        </motion.div>

        {/* ── Dropdown panel – slides down from pill ── */}
        <AnimatePresence>
          {isOpen && (
            <div style={{ position: 'absolute', top: 'calc(100% + 8px)', left: '50%', transform: 'translateX(-50%)', zIndex: 10 }}>
              <motion.div
                key="dropdown"
                initial={{ opacity: 0, y: -12, scaleY: 0.85, scaleX: 0.96 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scaleY: 1,
                  scaleX: 1,
                  backgroundColor: theme.dropdownBg,
                  borderColor: theme.dropdownBorder,
                  boxShadow: theme.dropdownShadow,
                }}
                exit={{ opacity: 0, y: -10, scaleY: 0.85, scaleX: 0.96 }}
                transition={prefersReducedMotion ? { duration: 0 } : soft}
                style={{
                  transformOrigin: 'top center',
                // Responsive dropdown: matches dynamic island expanded width on mobile
                width: isMobile ? 220 : 260,
                // Mobile: reduced blur for performance
                backdropFilter: isMobile ? 'blur(12px)' : 'blur(24px)',
                WebkitBackdropFilter: isMobile ? 'blur(12px)' : 'blur(24px)',
                borderWidth: '1px',
                borderStyle: 'solid',
                borderRadius: 22,
                padding: isMobile ? '8px 8px 10px' : '10px 10px 12px',
                display: 'flex',
                flexDirection: 'column',
                gap: 5,
              }}
            >
              {/* Thin top divider line */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{
                  scaleX: 1,
                  backgroundColor: theme.dropdownDivider,
                }}
                exit={{ scaleX: 0 }}
                transition={{ duration: 0.2 }}
                style={{
                  height: 1,
                  borderRadius: 1,
                  marginBottom: 5,
                  transformOrigin: 'left',
                }}
              />

              {navLinks.map((link, i) => {
                const isActive = activeSection === link.href.replace('#', '')
                
                return (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={handleLink}
                    initial={{ opacity: 0, x: -8, y: -4 }}
                    animate={{
                      opacity: 1,
                      x: 0,
                      y: 0,
                      backgroundColor: theme.linkBg,
                      borderColor: theme.linkBorder,
                      color: theme.linkText,
                    }}
                    exit={{ opacity: 0, x: -6, y: -3 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { ...spring, delay: 0.03 + i * 0.045 }
                    }
                    whileHover={isMobile ? undefined : {
                      scale: 1.015,
                      x: 2,
                      transition: { duration: 0.15 },
                    }}
                    whileTap={{ scale: 0.97 }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      // Mobile: slightly tighter padding to fit the smaller dropdown
                      padding: isMobile ? '8px 12px' : '10px 12px',
                      borderRadius: 13,
                      borderWidth: '1px',
                      borderStyle: 'solid',
                      fontFamily: 'var(--font-inter), Inter, sans-serif',
                      fontWeight: isActive ? 700 : 500, // Make the active section link bold
                      fontSize: isMobile ? '0.75rem' : '0.83rem',
                      letterSpacing: '0.01em',
                      textDecoration: 'none',
                      cursor: 'pointer',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                      // Instant tap on mobile
                      touchAction: 'manipulation',
                      // Scale down touch target height slightly to match aesthetic
                      minHeight: isMobile ? 38 : undefined,
                    }}
                  >
                    <span className="flex items-center gap-2">
                      {isActive && (
                        // Active section bullet
                        <motion.span
                          layoutId="activeIndicator"
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: isOverDarkBg ? '#111' : '#eb4d6d' }}
                        />
                      )}
                      {link.label}
                    </span>
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none"
                      style={{ opacity: isActive ? 0.8 : 0.35, flexShrink: 0, color: 'currentColor' }}>
                      <path d="M2.5 6H9.5M6.5 3L9.5 6L6.5 9"
                        stroke="currentColor" strokeWidth="1.5"
                        strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </motion.a>
                )
              })}

              {/* Status pulse */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ delay: prefersReducedMotion ? 0 : 0.25, duration: 0.2 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 7,
                  padding: '8px 12px 2px',
                }}
              >
                <motion.span
                  animate={{ scale: [1, 1.5, 1], opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  style={{
                    width: 6, height: 6,
                    borderRadius: '50%',
                    background: '#4ade80',
                    display: 'inline-block',
                    flexShrink: 0,
                  }}
                />
                <motion.span 
                  animate={{ color: theme.statusText }}
                  style={{
                    fontFamily: 'var(--font-inter), Inter, sans-serif',
                    fontSize: isMobile ? '0.6rem' : '0.68rem',
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                    fontWeight: 500,
                  }}
                >
                  Available for work
                </motion.span>
              </motion.div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
