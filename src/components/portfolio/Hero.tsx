'use client'

import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion'
import { useRef, useState } from 'react'
import { profile } from '@/data/profile'
import Image from 'next/image'
import { Cloud, ServerCog } from 'lucide-react'

const EASE: [number, number, number, number] = [0.25, 1, 0.5, 1]

const PROFILE_IMAGE =
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&h=800&fit=crop&crop=face'

const floatSparkle = {
  y: [0, -8, 0],
  rotate: [-15, -8, -15],
}

const floatLightning = {
  y: [0, 8, 0],
  rotate: [20, 12, 20],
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
      <div className="absolute inset-0 flex flex-col items-center justify-start pt-[26vh] md:pt-[28vh] z-10 pointer-events-none text-center">
        {profile.heroTitle.map((line, i) => (
          <div key={line} className="w-full overflow-hidden flex justify-center" style={{ lineHeight: 0.9 }}>
            <motion.div
              className="inline-flex items-center justify-center uppercase"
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
                <motion.span
                  aria-hidden="true"
                  className="flex-shrink-0 inline-flex"
                  animate={floatSparkle}
                  transition={{ duration: 5.5, ease: 'easeInOut', repeat: Infinity }}
                >
                  <Cloud
                    className="w-[clamp(36px,5.5vw,80px)] h-[clamp(36px,5.5vw,80px)] text-[#111]"
                    strokeWidth={1.8}
                  />
                </motion.span>
              )}
              <span>{line}</span>
              {i === 1 && (
                <motion.span
                  aria-hidden="true"
                  className="flex-shrink-0 inline-flex"
                  animate={floatLightning}
                  transition={{ duration: 6.2, ease: 'easeInOut', repeat: Infinity, delay: 0.3 }}
                >
                  <ServerCog
                    className="w-[clamp(30px,5vw,65px)] h-[clamp(42px,7vw,90px)] text-[#111]"
                    strokeWidth={1.8}
                  />
                </motion.span>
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
          </motion.div>
        </motion.div>
      </motion.div>

    </section>
  )
}
