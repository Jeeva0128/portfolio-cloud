'use client'

import Lenis from '@studio-freight/lenis'
import { useEffect, useRef, ReactNode } from 'react'

export default function SmoothScroller({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    })

    lenisRef.current = lenis

    document.documentElement.classList.add('lenis')
    document.documentElement.classList.add('lenis-smooth')

    let rafId: number

    function raf(time: number) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }

    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      document.documentElement.classList.remove('lenis')
      document.documentElement.classList.remove('lenis-smooth')
      lenisRef.current = null
    }
  }, [])

  return <>{children}</>
}
