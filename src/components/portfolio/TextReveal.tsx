'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { useMobilePerf } from '@/hooks/useMobilePerf'

interface WordProps {
  children: string
  range: [number, number]
  progress: any
  prefersReducedMotion: boolean | null
  isAccent: boolean
}

function Word({ children, range, progress, prefersReducedMotion, isAccent }: WordProps) {
  const opacity = useTransform(progress, range, [0.15, 1])

  return (
    <span className="relative mr-3 sm:mr-4 md:mr-5 lg:mr-6 mt-1.5 md:mt-2 inline-block">
      {/* Background shadow word */}
      <span
        className={cn(
          "absolute font-inter font-extrabold tracking-tighter",
          isAccent ? "text-[#eb4d6d]/20" : "text-[#111]/15"
        )}
        aria-hidden="true"
      >
        {children}
      </span>
      {/* Scroll-revealed word */}
      <motion.span
        style={{ opacity: prefersReducedMotion ? 1 : opacity }}
        className={cn(
          "font-inter font-extrabold tracking-tighter",
          isAccent ? "text-[#eb4d6d]" : "text-[#111]"
        )}
      >
        {children}
      </motion.span>
    </span>
  )
}

export default function TextReveal({ text }: { text: string }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const { isMobile } = useMobilePerf()

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  const words = text.split(' ')

  return (
    // Mobile: shorter scroll distance (120vh vs 140vh) for quicker reveal
    // and less time spent with the sticky container consuming GPU compositing.
    <div ref={containerRef} className="relative" style={{ height: isMobile ? '120vh' : '140vh' }}>
      {/* Sticky inner container — pinned to viewport center while scrolling */}
      <div className="sticky top-0 h-[70vh] md:h-[80vh] flex items-center select-none px-6 sm:px-10 md:px-14 lg:px-20">
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-inter font-extrabold leading-[1.1] tracking-tight flex flex-wrap justify-start w-full">
          {words.map((word, i) => {
            const start = i / words.length
            const end = start + 1 / words.length
            const isAccent = i < 4

            return (
              <Word
                key={i}
                range={[start, end]}
                progress={scrollYProgress}
                prefersReducedMotion={prefersReducedMotion}
                isAccent={isAccent}
              >
                {word}
              </Word>
            )
          })}
        </h2>
      </div>
    </div>
  )
}
