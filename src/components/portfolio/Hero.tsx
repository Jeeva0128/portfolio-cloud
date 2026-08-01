'use client'

import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion'
import { useRef, useState } from 'react'
import { profile } from '@/data/profile'
import Image from 'next/image'
import BrandLogo from './BrandLogo'

const EASE: [number, number, number, number] = [0.25, 1, 0.5, 1]

const PROFILE_IMAGE =
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&h=800&fit=crop&crop=face'

function SparkleIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M40 0L44 36L80 40L44 44L40 80L36 44L0 40L36 36L40 0Z"
        fill="#111"
      />
      <path
        d="M40 0L44 36L80 40L44 44L40 80L36 44L0 40L36 36L40 0Z"
        fill="#eb4d6d"
        opacity="0.3"
      />
    </svg>
  )
}

function LightningIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 72"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M28 0L0 38H18L14 72L48 28H28L28 0Z"
        fill="#111"
      />
      <path
        d="M28 0L0 38H18L14 72L48 28H28L28 0Z"
        fill="#eb4d6d"
        opacity="0.2"
      />
    </svg>
  )
}

export default function Hero() {
  const imageRef = useRef<HTMLDivElement>(null)
  const [isFlipped, setIsFlipped] = useState(false)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springConfig = { stiffness: 150, damping: 20, mass: 0.5 }
  const smoothX = useSpring(mouseX, springConfig)
  const smoothY = useSpring(mouseY, springConfig)

  const rotateYVal = useTransform(smoothX, [-0.5, 0.5], [10, -10])
  const rotateXVal = useTransform(smoothY, [-0.5, 0.5], [-10, 10])

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = imageRef.current?.getBoundingClientRect()
    if (!rect) return
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dx = (e.clientX - cx) / rect.width
    const dy = (e.clientY - cy) / rect.height
    mouseX.set(Math.max(-0.5, Math.min(0.5, dx)))
    mouseY.set(Math.max(-0.5, Math.min(0.5, dy)))
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* ─────────── Hero text ─────────── */}
      <div className="absolute inset-0 flex flex-col items-center justify-start pt-[26vh] md:pt-[28vh] z-10 pointer-events-none">
        {profile.heroTitle.map((line, i) => (
          <div key={line} className="overflow-hidden" style={{ lineHeight: 0.9 }}>
            <motion.div
              className="flex items-center justify-center uppercase"
              style={{
                fontSize: 'clamp(56px, 10vw, 130px)',
                fontWeight: 900,
                fontFamily: 'var(--font-archivo), Archivo, sans-serif',
                letterSpacing: '-0.04em',
                color: '#111',
                lineHeight: 0.9,
                gap: '0.05em',
              }}
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: 0.3 + i * 0.15 }}
            >
              {i === 0 && (
                <SparkleIcon
                  className="flex-shrink-0 w-[clamp(36px,5.5vw,80px)] h-[clamp(36px,5.5vw,80px)] -rotate-[15deg]"
                />
              )}
              <span>{line}</span>
              {i === 1 && (
                <LightningIcon
                  className="flex-shrink-0 w-[clamp(30px,5vw,65px)] h-[clamp(42px,7vw,90px)] rotate-[20deg]"
                />
              )}
            </motion.div>
          </div>
        ))}
      </div>

      {/* ─────────── Profile image ─────────── */}
      <motion.div
        ref={imageRef}
        className="absolute left-1/2 -translate-x-1/2 z-[1]"
        style={{ bottom: '8%', perspective: 1200 }}
        initial={{ scale: 0.5, y: 114, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: EASE, delay: 0.2 }}
        onMouseEnter={() => setIsFlipped(true)}
        onMouseLeave={() => setIsFlipped(false)}
      >
        <motion.div
          style={{ rotateX: rotateXVal, rotateY: rotateYVal, transformStyle: 'preserve-3d' }}
          className="relative w-[180px] md:w-[260px] aspect-[3/4]"
        >
          <motion.div
            className="relative w-full h-full"
            style={{ transformStyle: 'preserve-3d' }}
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            {/* Front face */}
            <div
              className="absolute inset-0 rounded-[20px] overflow-hidden bg-[#111]"
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
              }}
            >
              <Image
                src={PROFILE_IMAGE}
                alt={`${profile.firstName} portrait`}
                width={600}
                height={800}
                className="w-full h-full object-cover grayscale contrast-125"
                unoptimized
                priority
              />
            </div>

            {/* Back face */}
            <div
              className="absolute inset-0 rounded-[20px] overflow-hidden bg-[#111] flex flex-col items-center justify-center text-white p-4"
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
              }}
            >
              <BrandLogo
                tone="dark"
                showLabel={false}
                iconClassName="w-12 h-12"
                className="justify-center mb-4"
              />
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
          </motion.div>
        </motion.div>
      </motion.div>

      {/* ─────────── Bottom-left: ©2026 ─────────── */}
      <div
        className="fixed bottom-8 left-8 md:left-12 z-20 pointer-events-none select-none text-[48px] md:text-[80px]"
        style={{
          fontWeight: 800,
          fontFamily: 'var(--font-archivo), Archivo, sans-serif',
          color: '#111',
          lineHeight: 1,
        }}
      >
        ©{profile.copyrightYear}
      </div>

      {/* ─────────── Bottom-right: /CREATING SINCE ─────────── */}
      <div
        className="hidden sm:block fixed bottom-12 right-48 md:right-56 z-20 pointer-events-none select-none"
        style={{
          fontSize: 12,
          letterSpacing: '0.1em',
          color: '#11111180',
          fontFamily: 'var(--font-inter), Inter, sans-serif',
          textTransform: 'uppercase',
        }}
      >
        /CREATING SINCE {profile.creatingSince}
      </div>

      {/* ─────────── Bottom-right buttons ─────────── */}
      <div className="fixed bottom-8 right-8 z-20 flex flex-col gap-3">
        <motion.button
          type="button"
          whileHover={{ scale: 1.02, y: -1 }}
          whileTap={{ scale: 0.98 }}
          className="bg-[#111] text-white rounded-[12px] px-5 py-3 text-xs md:px-6 md:py-3.5 md:text-sm font-semibold"
          style={{ fontFamily: 'var(--font-inter), Inter, sans-serif' }}
        >
          Use for Free
        </motion.button>
        <motion.button
          type="button"
          whileHover={{ scale: 1.02, y: -1 }}
          whileTap={{ scale: 0.98 }}
          className="bg-[#111] text-white rounded-[12px] px-5 py-3 text-xs md:px-6 md:py-3.5 md:text-sm font-semibold"
          style={{ fontFamily: 'var(--font-inter), Inter, sans-serif' }}
        >
          More Templates
        </motion.button>

        {/* Made in Framer badge */}
        <div
          className="mt-1 bg-white rounded-full px-3 py-1.5 inline-flex items-center gap-1.5"
          style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
            <path d="M5 3L19 12L12 13L9 20L5 3Z" fill="#111" />
          </svg>
          <span
            className="text-[11px] font-medium text-[#111]"
            style={{ fontFamily: 'var(--font-inter), Inter, sans-serif' }}
          >
            Made in Framer
          </span>
        </div>
      </div>
    </section>
  )
}
