'use client'

import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { profile } from '@/data/profile'
import Image from 'next/image'
import { useMobilePerf } from '@/hooks/useMobilePerf'

// ── Floating objects configuration ──
const FLOATERS = [
  {
    id: 'cloud',
    className: 'top-[8%] md:top-[22%] left-[4%] md:left-[16%]',
    delay: 0,
    duration: 6,
    yRange: [-14, 14],
    rotate: [-6, 6],
    content: (
      <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm border border-black/8 rounded-2xl px-4 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.10)]">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#eb4d6d" strokeWidth="1.8">
          <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
        </svg>
        <span className="text-xs font-semibold text-[#111] tracking-wide font-mono">Cloud Infra</span>
      </div>
    ),
  },
  {
    id: 'aws',
    className: 'top-[12%] md:top-[34%] right-[4%] md:right-[15%]',
    delay: 0.8,
    duration: 7.5,
    yRange: [12, -12],
    rotate: [4, -4],
    content: (
      <div className="flex items-center gap-2 bg-[#111]/92 backdrop-blur-sm rounded-xl px-3.5 py-2 shadow-[0_8px_24px_rgba(0,0,0,0.22)]">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF9900" strokeWidth="1.8">
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <path d="M8 21h8M12 17v4" />
        </svg>
        <span className="text-[11px] font-bold text-white tracking-widest font-mono">AWS</span>
      </div>
    ),
  },
  {
    id: 'terminal',
    className: 'top-[88%] md:top-[58%] left-[4%] md:left-[14%]',
    delay: 1.4,
    duration: 8,
    yRange: [-10, 10],
    rotate: [-3, 3],
    content: (
      <div className="bg-[#111]/90 backdrop-blur-sm rounded-xl px-4 py-2.5 shadow-[0_8px_28px_rgba(0,0,0,0.25)] border border-white/10">
        <p className="text-[11px] font-mono text-[#eb4d6d] tracking-wide">$ terraform apply</p>
        <p className="text-[10px] font-mono text-white/40 mt-0.5">✓ 12 resources created</p>
      </div>
    ),
  },
  {
    id: 'docker',
    className: 'top-[82%] md:top-[20%] right-[4%] md:right-[22%]',
    delay: 0.4,
    duration: 5.5,
    yRange: [-16, 16],
    rotate: [8, -8],
    content: (
      <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm border border-black/8 rounded-2xl px-3.5 py-2 shadow-[0_6px_24px_rgba(0,0,0,0.10)]">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="#2496ED">
          <path d="M13 11h-2V9h2m2 2h-2V9h2M9 11H7V9h2m10.55-.5c-.28-1.9-1.6-3.55-3.37-4.5l-.58-.32-.34.56a5.5 5.5 0 0 0-.78 2.3 4.9 4.9 0 0 1 1.5 3.46h.56a3.92 3.92 0 0 1 2.96 1.33 3.7 3.7 0 0 1 .05 4.67c-.63.8-1.53 1.3-2.51 1.5H5.5C3.57 20 2 18.43 2 16.5a3.5 3.5 0 0 1 2.82-3.44l.68-.13v-.68a5.5 5.5 0 0 1 9.4-3.88l.1.1.4-.5A5.87 5.87 0 0 0 12 7a7 7 0 0 0-6.84 5.56A5.5 5.5 0 0 0 0 18.5C0 21.53 2.47 24 5.5 24h13c2.76 0 5-2.24 5-5a5 5 0 0 0-3.95-4.5z" />
        </svg>
        <span className="text-[11px] font-bold text-[#2496ED] tracking-widest font-mono">DOCKER</span>
      </div>
    ),
  },
  {
    id: 'ping',
    className: 'top-[75%] md:top-[70%] right-[4%] md:right-[18%]',
    delay: 1.8,
    duration: 6.8,
    yRange: [10, -10],
    rotate: [-5, 5],
    content: (
      <div className="flex items-center gap-2.5 bg-white/90 backdrop-blur-sm border border-black/8 rounded-2xl px-3.5 py-2.5 shadow-[0_6px_24px_rgba(0,0,0,0.10)]">
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
        </span>
        <span className="text-[11px] font-semibold text-[#111] tracking-wide font-mono">99.9% Uptime</span>
      </div>
    ),
  },
  {
    id: 'bracket',
    className: 'top-[45%] md:top-[46%] left-[2%] md:left-[12%]',
    delay: 2.2,
    duration: 9,
    yRange: [-8, 8],
    rotate: [-4, 4],
    content: (
      <span
        className="text-[56px] font-black text-[#111]/8 select-none font-mono"
        style={{ lineHeight: 1 }}
      >
        {'{ }'}
      </span>
    ),
  },
  {
    id: 'ring',
    className: 'top-[40%] md:top-[44%] right-[2%] md:right-[12%]',
    delay: 0.6,
    duration: 11,
    yRange: [6, -6],
    rotate: [180, 200],
    content: (
      <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
        <circle cx="26" cy="26" r="22" stroke="#eb4d6d" strokeWidth="1.5" strokeDasharray="6 5" opacity="0.4" />
        <circle cx="26" cy="26" r="4" fill="#eb4d6d" opacity="0.5" />
      </svg>
    ),
  },
  {
    id: 'ci',
    className: 'top-[82%] md:top-[82%] left-[4%] md:left-[14%]',
    delay: 1.2,
    duration: 7.2,
    yRange: [-12, 12],
    rotate: [3, -3],
    content: (
      <div className="flex items-center gap-2 bg-[#111]/90 backdrop-blur-sm rounded-xl px-3.5 py-2 shadow-[0_8px_24px_rgba(0,0,0,0.22)]">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64a0ff" strokeWidth="2">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
        <span className="text-[11px] font-bold text-white tracking-widest font-mono">CI / CD</span>
      </div>
    ),
  },
]

const EASE: [number, number, number, number] = [0.25, 1, 0.5, 1]
const PROFILE_IMAGE = '/img.png'

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@!%&'
const TARGET = 'ENGINEER'

// ── Scramble decode hook ──
// Each letter starts as a random char and "resolves" into the real letter
// with a staggered delay proportional to its index.
// Mobile: faster interval (80ms vs 50ms) and shorter scramble (250ms vs 420ms)
function useScramble(target: string, startDelay = 800, isMobile = false) {
  const [display, setDisplay] = useState(() => Array(target.length).fill(''))
  const [resolved, setResolved] = useState(() => Array(target.length).fill(false))

  const scrambleInterval = isMobile ? 80 : 50
  const scrambleDuration = isMobile ? 250 : 420

  useEffect(() => {
    const timers = new Set<ReturnType<typeof setTimeout>>()
    const intervals = new Set<ReturnType<typeof setInterval>>()

    const registerTimeout = (callback: () => void, delay: number) => {
      const timeoutId = setTimeout(() => {
        timers.delete(timeoutId)
        callback()
      }, delay)

      timers.add(timeoutId)
      return timeoutId
    }

    target.split('').forEach((letter, i) => {
      // Start scrambling each letter after staggered delay
      const scrambleStart = startDelay + i * 80

      registerTimeout(() => {
        const interval = setInterval(() => {
          setDisplay(prev => {
            const next = [...prev]
            next[i] = CHARS[Math.floor(Math.random() * CHARS.length)]
            return next
          })
        }, scrambleInterval)

        intervals.add(interval)

        // After scrambling, resolve to the real letter
        registerTimeout(() => {
          clearInterval(interval)
          intervals.delete(interval)
          setDisplay(prev => {
            const next = [...prev]
            next[i] = letter
            return next
          })
          setResolved(prev => {
            const next = [...prev]
            next[i] = true
            return next
          })
        }, scrambleDuration)
      }, scrambleStart)
    })

    return () => {
      timers.forEach(clearTimeout)
      intervals.forEach(clearInterval)
    }
  }, [target, startDelay, scrambleInterval, scrambleDuration])

  return { display, resolved }
}

export default function Hero() {
  const imageRef = useRef<HTMLDivElement>(null)
  const [isFlipped, setIsFlipped] = useState(false)
  const { isMobile } = useMobilePerf()

  const { display, resolved } = useScramble(TARGET, 900, isMobile)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springConfig = { stiffness: 150, damping: 20, mass: 0.5 }
  const smoothX = useSpring(mouseX, springConfig)
  const smoothY = useSpring(mouseY, springConfig)
  const rotateYVal = useTransform(smoothX, [-0.5, 0.5], [10, -10])
  const rotateXVal = useTransform(smoothY, [-0.5, 0.5], [-10, 10])

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (isMobile) return
    const rect = imageRef.current?.getBoundingClientRect()
    if (!rect) return
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    mouseX.set(Math.max(-0.5, Math.min(0.5, (e.clientX - cx) / rect.width)))
    mouseY.set(Math.max(-0.5, Math.min(0.5, (e.clientY - cy) / rect.height)))
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  const titleStyle: React.CSSProperties = {
    fontSize: 'clamp(56px, 9vw, 130px)',
    fontWeight: 900,
    fontFamily: 'var(--font-archivo), Archivo, sans-serif',
    letterSpacing: '-0.04em',
    lineHeight: 0.88,
  }

  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden"
      onMouseMove={isMobile ? undefined : handleMouseMove}
      onMouseLeave={isMobile ? undefined : handleMouseLeave}
    >
      {/* ── Ambient glow orbs ──
          Mobile: reduced blur, NO infinite animation (static glow).
          Desktop: full blur + infinite scale/translate loop. */}
      <motion.div
        className="pointer-events-none absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(235,77,109,0.10) 0%, transparent 70%)',
          filter: isMobile ? 'blur(30px)' : 'blur(72px)',
        }}
        animate={isMobile ? undefined : { scale: [1, 1.14, 1], x: [0, 22, 0], y: [0, 18, 0] }}
        transition={isMobile ? undefined : { duration: 10, ease: 'easeInOut', repeat: Infinity }}
      />
      <motion.div
        className="pointer-events-none absolute top-1/3 -right-24 w-[400px] h-[400px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(100,160,255,0.09) 0%, transparent 70%)',
          filter: isMobile ? 'blur(30px)' : 'blur(80px)',
        }}
        animate={isMobile ? undefined : { scale: [1, 1.09, 1], x: [0, -20, 0], y: [0, 24, 0] }}
        transition={isMobile ? undefined : { duration: 12, ease: 'easeInOut', repeat: Infinity, delay: 2.5 }}
      />

      {/* ── Dot grid texture ── */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.035]"
        style={{
          backgroundImage: 'radial-gradient(circle, #111 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* ── Floating objects ──
          Mobile: simple fade-in, NO infinite y/rotate loops (static after entry).
          Desktop: full infinite floating animation. */}
      {FLOATERS.map(({ id, className, delay, duration, yRange, rotate, content }) => (
        <motion.div
          key={id}
          className={`pointer-events-none absolute z-20 select-none ${className}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: delay + 1.2, ease: EASE }}
        >
          {isMobile ? (
            // Mobile: static — no infinite animation loop
            <div>{content}</div>
          ) : (
            // Desktop: full infinite floating animation
            <motion.div
              animate={{
                y: yRange,
                rotate,
              }}
              transition={{
                duration,
                ease: 'easeInOut',
                repeat: Infinity,
                repeatType: 'mirror',
                delay,
              }}
            >
              {content}
            </motion.div>
          )}
        </motion.div>
      ))}

      {/* ─────────── Hero titles ─────────── */}
      <div className="absolute inset-0 flex flex-col items-center justify-start pt-[26vh] md:pt-[14vh] z-10 pointer-events-none text-center">
        <h1 aria-label="CLOUD ENGINEER" className="flex flex-col items-center">
          {/* "CLOUD" — staggered letter slide-up */}
          <div className="overflow-hidden" style={{ lineHeight: 0.88 }}>
            <motion.div
              initial={{ y: '108%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.85, ease: EASE, delay: 0.25 }}
            >
              <span className="uppercase select-none text-[#111]" style={titleStyle}>
                CLOUD
              </span>
            </motion.div>
          </div>

          {/* Thin animated separator bar */}
          <motion.div
            className="rounded-full my-[6px]"
            style={{
              height: 2,
              background: 'linear-gradient(90deg, transparent 0%, #eb4d6d 40%, #64a0ff 65%, transparent 100%)',
            }}
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.75 }}
          />

          {/* "ENGINEER" — character scramble decode, letter by letter */}
          <div className="overflow-visible" style={{ lineHeight: 0.88 }}>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85, duration: 0.01 }}
              className="inline-flex"
              style={{ gap: '0.01em' }}
            >
              {display.map((char, i) => (
                <motion.span
                  key={i}
                  aria-hidden="true"
                  style={{
                    ...titleStyle,
                    display: 'inline-block',
                    minWidth: '0.58em',
                    // Resolved chars: solid dark. Scrambling chars: accent rose
                    color: resolved[i] ? '#111' : '#eb4d6d',
                    // Subtle scale pop when a letter resolves
                    scale: 1,
                  }}
                  animate={
                    resolved[i]
                      ? { color: '#111', y: 0 }
                      : { color: '#eb4d6d', y: [0, -4, 0] }
                  }
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                >
                  {char || '\u00A0'}
                </motion.span>
              ))}
            </motion.div>
          </div>
        </h1>

        {/* Tagline */}
        <motion.p
          className="mt-7 text-sm md:text-base text-[#111]/45 tracking-[0.22em] uppercase font-medium"
          style={{ fontFamily: 'var(--font-inter), Inter, sans-serif' }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 1.6 }}
        >
          {profile.name}&nbsp;&nbsp;·&nbsp;&nbsp;{profile.location}
        </motion.p>
      </div>

      {/* ─────────── Profile image ─────────── 
          Mobile: no 3D perspective, no tilt, no flip. Simple fade-in.
          Desktop: full 3D perspective + mouse-tracked tilt + hover flip. */}
      <motion.div
        ref={imageRef}
        className="absolute left-1/2 -translate-x-1/2 z-[1]"
        style={{ bottom: isMobile ? '22%' : '0%', perspective: isMobile ? undefined : 1200 }}
        initial={{ scale: 0.5, y: 114, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: EASE, delay: 0.2 }}
        onMouseEnter={isMobile ? undefined : () => setIsFlipped(true)}
        onMouseLeave={isMobile ? undefined : () => setIsFlipped(false)}
      >
        <motion.div
          style={isMobile
            ? undefined
            : { rotateX: rotateXVal, rotateY: rotateYVal, transformStyle: 'preserve-3d' }
          }
          className="relative w-[240px] md:w-[280px] lg:w-[min(380px,40vh)] aspect-[3/4]"
        >
          <motion.div
            className="relative w-full h-full"
            style={isMobile ? undefined : { transformStyle: 'preserve-3d' }}
            animate={isMobile ? undefined : { rotateY: isFlipped ? 180 : 0 }}
            transition={isMobile ? undefined : { duration: 0.6, ease: EASE }}
          >
            {/* Front face */}
            <div
              className="absolute inset-0 rounded-[20px] overflow-hidden bg-[#111]"
              style={isMobile
                ? undefined
                : { backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }
              }
            >
              <Image
                src={PROFILE_IMAGE}
                alt={`${profile.firstName} portrait`}
                width={600}
                height={800}
                sizes="(max-width: 768px) 240px, (max-width: 1024px) 280px, 380px"
                className="w-full h-full object-cover scale-110 grayscale"
                priority
              />
            </div>

            {/* Back face — desktop only */}
            {!isMobile && (
              <div
                className="absolute inset-0 rounded-[20px] overflow-hidden bg-[#111] flex flex-col items-center justify-center text-white p-4"
                style={{
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                }}
              >
                <div className="mb-4 h-12" aria-hidden="true" />
                <p
                  className="text-2xl md:text-3xl font-black uppercase tracking-tight"
                  style={{ fontFamily: 'var(--font-archivo), Archivo, sans-serif' }}
                >
                  {profile.name}
                </p>
                <div className="w-8 h-px bg-white/30 my-3" aria-hidden />
                <p
                  className="text-[10px] md:text-xs opacity-70 text-center uppercase tracking-wider"
                  style={{ fontFamily: 'var(--font-inter), Inter, sans-serif' }}
                >
                  {profile.role}
                </p>
                <p
                  className="text-[10px] md:text-xs opacity-50 mt-3 text-center"
                  style={{ fontFamily: 'var(--font-inter), Inter, sans-serif' }}
                >
                  Based in {profile.location}
                </p>
              </div>
            )}
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
