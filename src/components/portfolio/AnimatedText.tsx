'use client'

import { motion, type Variants } from 'framer-motion'
import { ElementType } from 'react'
import { useMobilePerf } from '@/hooks/useMobilePerf'

interface AnimatedTextProps {
  text: string
  className?: string
  delay?: number
  as?: ElementType
}

const wordVariants: Variants = {
  hidden: {
    y: '100%',
  },
  visible: {
    y: '0%',
    transition: {
      duration: 0.8,
      ease: [0.25, 1, 0.5, 1],
    },
  },
}

// Mobile: faster word reveal for snappier visual completion
const wordVariantsMobile: Variants = {
  hidden: {
    y: '100%',
  },
  visible: {
    y: '0%',
    transition: {
      duration: 0.5,
      ease: [0.25, 1, 0.5, 1],
    },
  },
}

export default function AnimatedText({
  text,
  className,
  delay = 0,
  as: Tag = 'p',
}: AnimatedTextProps) {
  const words = text.split(' ')
  const { isMobile } = useMobilePerf()

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        // Mobile: faster stagger (0.03s vs 0.05s) for fewer overlapping animation frames
        staggerChildren: isMobile ? 0.03 : 0.05,
        delayChildren: delay,
      },
    },
  }

  return (
    <motion.div
      className={className}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      style={{ display: 'flex', flexWrap: 'wrap' }}
    >
      {words.map((word, i) => (
        <span
          key={i}
          style={{
            overflow: 'hidden',
            display: 'inline-block',
            paddingRight: '0.25em',
          }}
        >
          <motion.span
            variants={isMobile ? wordVariantsMobile : wordVariants}
            style={{ display: 'inline-block' }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </motion.div>
  )
}