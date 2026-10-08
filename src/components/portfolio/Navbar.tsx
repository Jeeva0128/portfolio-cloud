'use client'

import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion, type Transition } from 'framer-motion'
import { navLinks } from '@/data/socials'
import { profile } from '@/data/profile'
import { useMobilePerf } from '@/hooks/useMobilePerf'

const SPRING: Transition = { type: 'spring', stiffness: 420, damping: 34, mass: 0.8 }
const SOFT: Transition = { type: 'spring', stiffness: 320, damping: 30, mass: 0.9 }
const SPRING_MOBILE: Transition = { type: 'spring', stiffness: 300, damping: 27, mass: 0.8 }
const SOFT_MOBILE: Transition = { type: 'spring', stiffness: 260, damping: 28, mass: 0.9 }

type GlassStyle = React.CSSProperties & Record<`--${string}`, string>

export default function Navbar() {
  const [hovered, setHovered] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [showNavHint, setShowNavHint] = useState(true)
  const prefersReducedMotion = useReducedMotion()
  const navRef = useRef<HTMLDivElement>(null)
  const { isMobile } = useMobilePerf()

  const spring = isMobile ? SPRING_MOBILE : SPRING
  const soft = isMobile ? SOFT_MOBILE : SOFT
  const pillExpanded = hovered || isOpen
  const isOverDarkBg = activeSection === 'contact'

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 },
    )

    navLinks.forEach((link) => {
      const section = document.getElementById(link.href.replace('#', ''))
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)
    return () => document.removeEventListener('mousedown', handleOutsideClick)
  }, [])

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion) return
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`)
  }

  const handlePointerLeave = (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty('--mouse-x', '50%')
    event.currentTarget.style.setProperty('--mouse-y', '50%')
  }

  const theme = {
    shellBackground: isOverDarkBg
      ? 'linear-gradient(140deg, rgba(255,255,255,.42), rgba(255,255,255,.18))'
      : 'linear-gradient(140deg, rgba(255,255,255,.22), rgba(255,255,255,.08))',
    shellBorder: isOverDarkBg ? 'rgba(255,255,255,.58)' : 'rgba(255,255,255,.34)',
    shellText: isOverDarkBg ? 'rgba(255,255,255,.96)' : '#171717',
    shellShadow: isOverDarkBg
      ? '0 18px 50px rgba(15,15,15,.08), 0 8px 20px rgba(255,255,255,.1), inset 0 1px 0 rgba(255,255,255,.64)'
      : '0 18px 56px rgba(0,0,0,.2), 0 8px 24px rgba(0,0,0,.12), inset 0 1px 0 rgba(255,255,255,.3)',
    dropdownBackground: isOverDarkBg
      ? 'linear-gradient(165deg, rgba(255,255,255,.48), rgba(255,255,255,.22))'
      : 'linear-gradient(165deg, rgba(255,255,255,.26), rgba(255,255,255,.1))',
    dropdownBorder: isOverDarkBg ? 'rgba(255,255,255,.62)' : 'rgba(255,255,255,.28)',
    dropdownShadow: isOverDarkBg
      ? '0 26px 70px rgba(15,15,15,.12), inset 0 1px 0 rgba(255,255,255,.68)'
      : '0 28px 72px rgba(0,0,0,.26), 0 10px 24px rgba(0,0,0,.14), inset 0 1px 0 rgba(255,255,255,.28)',
    text: isOverDarkBg ? 'rgba(255,255,255,.94)' : 'rgba(20,20,20,.9)',
    mutedText: isOverDarkBg ? 'rgba(255,255,255,.52)' : 'rgba(17,17,17,.48)',
    activeBackground: isOverDarkBg
      ? 'linear-gradient(145deg, rgba(255,255,255,.44), rgba(255,255,255,.18))'
      : 'linear-gradient(145deg, rgba(255,255,255,.34), rgba(255,255,255,.14))',
    activeBorder: isOverDarkBg ? 'rgba(255,255,255,.68)' : 'rgba(255,255,255,.4)',
    activeDot: isOverDarkBg ? 'rgba(17,17,17,.84)' : 'rgba(255,255,255,.84)',
  }

  const handleLink = () => {
    setIsOpen(false)
    setHovered(false)
    setShowNavHint(false)
  }

  return (
    <div
      ref={navRef}
      className="fixed z-50"
      style={{
        top: 'max(20px, env(safe-area-inset-top, 20px))',
        left: '50%',
        transform: 'translateX(-50%)',
      }}
    >
      <motion.div
        initial={{ y: -28, opacity: 0, scale: 0.92 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={prefersReducedMotion ? { duration: 0 } : { ...spring, delay: 0.1 }}
      >
        <AnimatePresence>
          {showNavHint && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.88 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.9 }}
              transition={prefersReducedMotion ? { duration: 0 } : { ...soft, delay: 0.65 }}
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: isMobile ? 56 : 72,
                left: '50%',
                transform: 'translateX(-50%)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 5,
                color: isOverDarkBg ? 'rgba(255,255,255,.82)' : 'rgba(17,17,17,.68)',
                fontFamily: 'var(--font-inter), Inter, sans-serif',
                fontSize: isMobile ? '0.62rem' : '0.68rem',
                fontWeight: 600,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
                pointerEvents: 'none',
                zIndex: 20,
              }}
            >
              <span
                style={{
                  padding: '6px 10px',
                  borderRadius: 9999,
                  background: isOverDarkBg ? 'rgba(20,20,20,.36)' : 'rgba(255,255,255,.62)',
                  border: `1px solid ${isOverDarkBg ? 'rgba(255,255,255,.24)' : 'rgba(255,255,255,.72)'}`,
                  boxShadow: isOverDarkBg
                    ? '0 8px 18px rgba(0,0,0,.16), inset 0 1px 0 rgba(255,255,255,.18)'
                    : '0 8px 18px rgba(30,20,10,.08), inset 0 1px 0 rgba(255,255,255,.82)',
                  backdropFilter: 'blur(12px) saturate(140%)',
                  WebkitBackdropFilter: 'blur(12px) saturate(140%)',
                }}
              >
                Tap to explore
              </span>
              <motion.span
                animate={prefersReducedMotion ? { y: 0, opacity: 0.7 } : { y: [0, 4, 0], opacity: [0.55, 1, 0.55] }}
                transition={prefersReducedMotion ? { duration: 0 } : { duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                style={{ fontSize: '1rem', lineHeight: 0.7 }}
              >
                ↓
              </motion.span>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          onHoverStart={() => setHovered(true)}
          onHoverEnd={() => { if (!isOpen) setHovered(false) }}
          onClick={() => {
            setShowNavHint(false)
            if (isMobile) {
              const nextState = !isOpen
              setIsOpen(nextState)
              setHovered(nextState)
            }
          }}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          whileHover={isMobile || prefersReducedMotion ? undefined : { y: -1.5, scale: 1.006 }}
          animate={{
            width: pillExpanded ? (isMobile ? 220 : 360) : (isMobile ? 116 : 180),
            background: theme.shellBackground,
            borderColor: theme.shellBorder,
            boxShadow: theme.shellShadow,
          }}
          transition={prefersReducedMotion ? { duration: 0 } : spring}
          style={{
            '--mouse-x': '50%',
            '--mouse-y': '50%',
            height: isMobile ? 48 : 64,
            borderRadius: 9999,
            backdropFilter: isMobile ? 'blur(16px) saturate(145%)' : 'blur(22px) saturate(165%)',
            WebkitBackdropFilter: isMobile ? 'blur(16px) saturate(145%)' : 'blur(22px) saturate(165%)',
            border: '1px solid transparent',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: isMobile ? '0 16px' : '0 24px',
            overflow: 'hidden',
            position: 'relative',
            isolation: 'isolate',
            touchAction: 'manipulation',
          } as GlassStyle}
        >
          <span
            aria-hidden
            style={{
              position: 'absolute',
              inset: 1,
              borderRadius: 9999,
              pointerEvents: 'none',
              background: 'radial-gradient(130px circle at var(--mouse-x) var(--mouse-y), rgba(255,255,255,.26), transparent 60%)',
              zIndex: 0,
            }}
          />
          <span
            aria-hidden
            style={{
              position: 'absolute',
              inset: 1,
              borderRadius: 9999,
              pointerEvents: 'none',
              background: `linear-gradient(180deg, ${isOverDarkBg ? 'rgba(255,255,255,.5)' : 'rgba(255,255,255,.24)'} 0%, transparent 52%, rgba(255,255,255,.1) 100%)`,
              zIndex: 0,
            }}
          />
          <span
            aria-hidden
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: 9999,
              boxShadow: `inset 0 1px 0 ${isOverDarkBg ? 'rgba(255,255,255,.76)' : 'rgba(255,255,255,.24)'}, inset 0 -1px 0 rgba(255,255,255,.08)`,
              pointerEvents: 'none',
              zIndex: 0,
            }}
          />

          <motion.span
            layout="position"
            animate={{ color: theme.shellText }}
            transition={prefersReducedMotion ? { duration: 0 } : spring}
            style={{
              position: 'relative',
              zIndex: 1,
              fontFamily: 'var(--font-inter), Inter, sans-serif',
              fontWeight: 700,
              fontSize: isMobile ? '0.9rem' : '1.05rem',
              letterSpacing: '0.03em',
              textTransform: 'uppercase',
              userSelect: 'none',
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            {profile.firstName}
          </motion.span>

          <AnimatePresence>
            {pillExpanded && (
              <motion.button
                key="dots-btn"
                initial={{ opacity: 0, scale: 0.6, x: 10 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.6, x: 8 }}
                transition={prefersReducedMotion ? { duration: 0 } : { ...spring, delay: 0.05 }}
                onClick={(event) => {
                  event.stopPropagation()
                  setShowNavHint(false)
                  setIsOpen((value) => !value)
                }}
                whileHover={isMobile || prefersReducedMotion ? undefined : { scale: 1.04 }}
                whileTap={{ scale: 0.9 }}
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
                style={{
                  width: isMobile ? 36 : 44,
                  height: isMobile ? 36 : 44,
                  borderRadius: 9999,
                  background: isOverDarkBg
                    ? 'linear-gradient(160deg, rgba(255,255,255,.2), rgba(255,255,255,.08))'
                    : 'linear-gradient(160deg, rgba(255,255,255,.82), rgba(237,235,232,.64))',
                  border: `1px solid ${isOverDarkBg ? 'rgba(255,255,255,.72)' : 'rgba(255,255,255,.22)'}`,
                  boxShadow: isOverDarkBg ? '0 8px 20px rgba(10,10,10,.08), inset 0 1px 0 rgba(255,255,255,.84)' : '0 10px 22px rgba(0,0,0,.26), inset 0 1px 0 rgba(255,255,255,.24)',
                  color: isOverDarkBg ? 'rgba(255,255,255,.94)' : '#18181b',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  cursor: 'pointer',
                  outline: 'none',
                  marginLeft: 12,
                  touchAction: 'manipulation',
                  position: 'relative',
                  zIndex: 1,
                }}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {isOpen ? (
                    <motion.svg key="x" width="13" height="13" viewBox="0 0 13 13" fill="none" initial={{ opacity: 0, rotate: -45, scale: 0.7 }} animate={{ opacity: 1, rotate: 0, scale: 1 }} exit={{ opacity: 0, rotate: 45, scale: 0.7 }} transition={prefersReducedMotion ? { duration: 0 } : spring}>
                      <path d="M1.5 1.5L11.5 11.5M11.5 1.5L1.5 11.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </motion.svg>
                  ) : (
                    <motion.svg key="dots" width="16" height="4" viewBox="0 0 16 4" fill="none" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} transition={prefersReducedMotion ? { duration: 0 } : spring}>
                      <circle cx="2" cy="2" r="2" fill="currentColor" />
                      <circle cx="8" cy="2" r="2" fill="currentColor" />
                      <circle cx="14" cy="2" r="2" fill="currentColor" />
                    </motion.svg>
                  )}
                </AnimatePresence>
              </motion.button>
            )}
          </AnimatePresence>
        </motion.div>

        <AnimatePresence>
          {isOpen && (
            <div style={{ position: 'absolute', top: 'calc(100% + 8px)', left: '50%', transform: 'translateX(-50%)', zIndex: 10 }}>
              <motion.div
                key="dropdown"
                initial={{ opacity: 0, y: -12, scaleY: 0.85, scaleX: 0.96 }}
                animate={{ opacity: 1, y: 0, scaleY: 1, scaleX: 1, background: theme.dropdownBackground, borderColor: theme.dropdownBorder, boxShadow: theme.dropdownShadow }}
                exit={{ opacity: 0, y: -10, scaleY: 0.85, scaleX: 0.96 }}
                transition={prefersReducedMotion ? { duration: 0 } : soft}
                onPointerMove={handlePointerMove}
                onPointerLeave={handlePointerLeave}
                style={{
                  '--mouse-x': '50%',
                  '--mouse-y': '50%',
                  width: isMobile ? 220 : 262,
                  backdropFilter: isMobile ? 'blur(18px) saturate(140%)' : 'blur(24px) saturate(155%)',
                  WebkitBackdropFilter: isMobile ? 'blur(18px) saturate(140%)' : 'blur(24px) saturate(155%)',
                  border: '1px solid transparent',
                  borderRadius: 22,
                  padding: isMobile ? '8px 8px 10px' : '10px 10px 12px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 5,
                  overflow: 'hidden',
                  isolation: 'isolate',
                  transformOrigin: 'top center',
                } as GlassStyle}
              >
                <span aria-hidden style={{ position: 'absolute', inset: 1, borderRadius: 21, pointerEvents: 'none', background: 'radial-gradient(180px circle at var(--mouse-x) var(--mouse-y), rgba(255,255,255,.24), transparent 64%)', zIndex: 0 }} />
                <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1, backgroundColor: isOverDarkBg ? 'rgba(17,17,17,.12)' : 'rgba(255,255,255,.14)' }} exit={{ scaleX: 0 }} transition={{ duration: 0.2 }} style={{ height: 1, borderRadius: 1, marginBottom: 5, transformOrigin: 'left', position: 'relative', zIndex: 1 }} />

                {navLinks.map((link, index) => {
                  const isActive = activeSection === link.href.replace('#', '')
                  return (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      onClick={handleLink}
                      initial={{ opacity: 0, x: -8, y: -4 }}
                      animate={{ opacity: 1, x: 0, y: 0, backgroundColor: isActive ? 'rgba(255,255,255,.08)' : 'rgba(255,255,255,.035)', borderColor: isActive ? theme.activeBorder : (isOverDarkBg ? 'rgba(17,17,17,.08)' : 'rgba(255,255,255,.14)'), color: isActive ? theme.shellText : theme.text }}
                      exit={{ opacity: 0, x: -6, y: -3 }}
                      transition={prefersReducedMotion ? { duration: 0 } : { ...spring, delay: 0.03 + index * 0.045 }}
                      whileHover={isMobile || prefersReducedMotion ? undefined : { scale: 1.02, y: -1 }}
                      whileTap={{ scale: 0.97 }}
                      onPointerMove={handlePointerMove}
                      onPointerLeave={handlePointerLeave}
                      style={{
                        '--mouse-x': '50%',
                        '--mouse-y': '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        position: 'relative',
                        overflow: 'hidden',
                        zIndex: 1,
                        padding: isMobile ? '8px 12px' : '10px 12px',
                        borderRadius: 13,
                        border: '1px solid transparent',
                        fontFamily: 'var(--font-inter), Inter, sans-serif',
                        fontWeight: isActive ? 600 : 500,
                        fontSize: isMobile ? '0.75rem' : '0.83rem',
                        letterSpacing: '0.008em',
                        textDecoration: 'none',
                        cursor: 'pointer',
                        boxShadow: isOverDarkBg ? '0 5px 14px rgba(0,0,0,.06), inset 0 1px 0 rgba(255,255,255,.22)' : '0 8px 18px rgba(0,0,0,.24), inset 0 1px 0 rgba(255,255,255,.12)',
                        touchAction: 'manipulation',
                        minHeight: isMobile ? 38 : undefined,
                        backdropFilter: 'blur(14px) saturate(120%)',
                        WebkitBackdropFilter: 'blur(14px) saturate(120%)',
                      } as GlassStyle}
                    >
                      {isActive && (
                        <motion.span layoutId="activeLiquidIndicator" transition={prefersReducedMotion ? { duration: 0 } : soft} style={{ position: 'absolute', inset: 1, borderRadius: 12, background: theme.activeBackground, border: `1px solid ${theme.activeBorder}`, boxShadow: `inset 0 1px 0 ${isOverDarkBg ? 'rgba(255,255,255,.64)' : 'rgba(255,255,255,.18)'}, 0 8px 18px rgba(0,0,0,.08)`, pointerEvents: 'none', zIndex: 0 }} />
                      )}
                      <span aria-hidden style={{ position: 'absolute', inset: 1, borderRadius: 12, pointerEvents: 'none', opacity: isActive ? 0.55 : 0.35, background: 'radial-gradient(90px circle at var(--mouse-x) var(--mouse-y), rgba(255,255,255,.22), transparent 64%)', zIndex: 0 }} />
                      <span style={{ display: 'flex', alignItems: 'center', gap: 8, position: 'relative', zIndex: 1 }}>
                        <span aria-hidden style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: isActive ? theme.activeDot : 'transparent', boxShadow: isActive ? '0 0 0 5px rgba(255,255,255,.06)' : 'none', flexShrink: 0 }} />
                        {link.label}
                      </span>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ opacity: isActive ? 0.95 : 0.52, flexShrink: 0, color: isActive ? theme.shellText : theme.mutedText, position: 'relative', zIndex: 1 }}>
                        <path d="M2.5 6H9.5M6.5 3L9.5 6L6.5 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </motion.a>
                  )
                })}

                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ delay: prefersReducedMotion ? 0 : 0.25, duration: 0.2 }} style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '8px 12px 2px', position: 'relative', zIndex: 1 }}>
                  <motion.span
                    animate={prefersReducedMotion ? { scale: 1, opacity: 0.85 } : { scale: [1, 1.35, 1], opacity: [0.72, 1, 0.72] }}
                    transition={prefersReducedMotion ? { duration: 0 } : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ width: 6, height: 6, borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 10px rgba(74,222,128,.45)', display: 'inline-block', flexShrink: 0 }}
                  />
                  <span style={{ color: theme.mutedText, fontFamily: 'var(--font-inter), Inter, sans-serif', fontSize: isMobile ? '0.6rem' : '0.68rem', letterSpacing: '0.04em', textTransform: 'uppercase', fontWeight: 500 }}>
                    Available for work
                  </span>
                </motion.div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
