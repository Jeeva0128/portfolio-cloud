'use client'

import { useSyncExternalStore, useState, useEffect } from 'react'

// ─── Mobile Performance Detection Hook ───
// Uses matchMedia (not resize listeners) for zero-cost breakpoint detection.
// Shared across Hero, Navbar, ScrollReveal, and SmoothScroller to avoid
// duplicated resize event listeners.

const MOBILE_QUERY = '(max-width: 768px)'
const COARSE_QUERY = '(pointer: coarse)'
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

function createMediaQueryStore(query: string) {
  let mql: MediaQueryList | null = null

  function getMql() {
    if (mql === null && typeof window !== 'undefined') {
      mql = window.matchMedia(query)
    }
    return mql
  }

  return {
    subscribe(callback: () => void) {
      const m = getMql()
      if (!m) return () => {}
      m.addEventListener('change', callback)
      return () => m.removeEventListener('change', callback)
    },
    getSnapshot() {
      return getMql()?.matches ?? false
    },
    getServerSnapshot() {
      return false
    },
  }
}

const mobileStore = createMediaQueryStore(MOBILE_QUERY)
const coarseStore = createMediaQueryStore(COARSE_QUERY)
const reducedMotionStore = createMediaQueryStore(REDUCED_MOTION_QUERY)

/**
 * Shared hook for mobile performance detection.
 * Uses `useSyncExternalStore` for tear-free reads — no useEffect, no state.
 *
 * - `isMobile`: viewport ≤ 768px
 * - `isCoarse`: touch device (pointer: coarse)
 * - `prefersReducedMotion`: user prefers reduced motion
 */
export function useMobilePerf() {
  const [mounted, setMounted] = useState(false)

  // Wait until after client-side hydration to show mobile-specific UI
  // This prevents React hydration mismatch errors.
  useEffect(() => {
    setMounted(true)
  }, [])

  const isMobile = useSyncExternalStore(
    mobileStore.subscribe,
    mobileStore.getSnapshot,
    mobileStore.getServerSnapshot,
  )
  const isCoarse = useSyncExternalStore(
    coarseStore.subscribe,
    coarseStore.getSnapshot,
    coarseStore.getServerSnapshot,
  )
  const prefersReducedMotion = useSyncExternalStore(
    reducedMotionStore.subscribe,
    reducedMotionStore.getSnapshot,
    reducedMotionStore.getServerSnapshot,
  )

  return {
    isMobile: mounted ? isMobile : false,
    isCoarse: mounted ? isCoarse : false,
    prefersReducedMotion: mounted ? prefersReducedMotion : false,
  }
}
