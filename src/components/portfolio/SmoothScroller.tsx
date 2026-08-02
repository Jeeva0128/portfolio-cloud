'use client'

import { ReactLenis, useLenis } from '@studio-freight/react-lenis'
import { ReactNode } from 'react'
import { useMobilePerf } from '@/hooks/useMobilePerf'

export default function SmoothScroller({ children }: { children: ReactNode }) {
  const { isCoarse } = useMobilePerf()

  // On touch devices, skip Lenis entirely.
  // Lenis runs a continuous requestAnimationFrame loop to override
  // native scroll physics. On mobile, native momentum scrolling is
  // already smooth and more performant — the rAF loop is pure overhead.
  if (isCoarse) {
    return <>{children}</>
  }

  return <LenisScroller>{children}</LenisScroller>
}

function LenisScroller({ children }: { children: ReactNode }) {
  const lenis = useLenis()

  const handleAnchorClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement
    const anchor = target.closest('a')
    if (!anchor) return

    const href = anchor.getAttribute('href')
    if (!href) return

    let url: URL
    try {
      url = new URL(href, window.location.href)
    } catch {
      return
    }

    if (url.origin !== window.location.origin || url.pathname !== window.location.pathname) {
      return
    }

    if (!url.hash || url.hash.length <= 1) return

    const targetElement = document.getElementById(decodeURIComponent(url.hash.slice(1)))

    if (targetElement && lenis) {
      e.preventDefault()
      lenis.scrollTo(targetElement, {
        offset: 0,
        duration: 1.2,
      })
      window.history.pushState(null, '', url.hash)
    }
  }

  return (
    <ReactLenis
      root
      options={{
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      }}
    >
      <div onClick={handleAnchorClick}>
        {children}
      </div>
    </ReactLenis>
  )
}
