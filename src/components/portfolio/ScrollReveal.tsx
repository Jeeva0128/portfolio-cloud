'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useMobilePerf } from '@/hooks/useMobilePerf'

type Direction = 'up' | 'down' | 'left' | 'right'

interface ScrollRevealProps {
  children: React.ReactNode
  className?: string
  delay?: number
  direction?: Direction
}

const getInitialOffset = (direction: Direction) => {
  switch (direction) {
    case 'up':
      return { x: 0, y: 40 }
    case 'down':
      return { x: 0, y: -40 }
    case 'left':
      return { x: 40, y: 0 }
    case 'right':
      return { x: -40, y: 0 }
  }
}

export default function ScrollReveal({
  children,
  className,
  delay = 0,
  direction = 'up',
}: ScrollRevealProps) {
  const ref = useRef(null)
  const { isMobile } = useMobilePerf()

  // Mobile: once: true — animate in once and stay visible.
  // Desktop: once: false — re-trigger animations on scroll (original behavior).
  //
  // Why: On mobile, once: false causes every section to re-animate and
  // recalculate styles on every scroll direction change. With 12+ ScrollReveal
  // instances, this creates constant layout thrashing. Using once: true on
  // mobile eliminates all redundant animation recalculations.
  const isInView = useInView(ref, { once: isMobile, margin: '-80px' })

  // On mobile, reduce the translate offset for snappier, cheaper animations
  const mobileScale = isMobile ? 0.5 : 1
  const offset = getInitialOffset(direction)
  const scaledOffset = {
    x: offset.x * mobileScale,
    y: offset.y * mobileScale,
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, x: scaledOffset.x, y: scaledOffset.y }}
      animate={
        isInView
          ? { opacity: 1, x: 0, y: 0 }
          : { opacity: 0, x: scaledOffset.x, y: scaledOffset.y }
      }
      transition={{
        duration: isMobile ? 0.5 : 0.8,
        ease: [0.25, 1, 0.5, 1],
        delay: isMobile ? delay * 0.6 : delay,
      }}
    >
      {children}
    </motion.div>
  )
}