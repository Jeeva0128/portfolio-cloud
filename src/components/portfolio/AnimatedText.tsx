'use client'

import { motion, type Variants } from 'framer-motion'
import { ElementType } from 'react'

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

export default function AnimatedText({
  text,
  className,
  delay = 0,
  as: Tag = 'p',
}: AnimatedTextProps) {
  const words = text.split(' ')

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05,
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
            variants={wordVariants}
            style={{ display: 'inline-block' }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </motion.div>
  )
}