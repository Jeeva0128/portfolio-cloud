'use client'

import { navLinks, socials } from '@/data/socials'
import ScrollReveal from './ScrollReveal'
import type { ReactNode } from 'react'
import BrandLogo from './BrandLogo'

const socialIcons: Record<string, ReactNode> = {
  X: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  Instagram: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  ),
  LinkedIn: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.063 2.063 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
  YouTube: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  ),
}

export default function Footer() {
  return (
    <footer className="bg-[#faf7f3] border-t border-[#111]/10 py-12 md:py-16 px-6 md:px-12 lg:px-20 mt-auto">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8">
            {/* LEFT: Brand */}
            <BrandLogo
              tone="light"
              showSubtitle
              className="justify-center md:justify-start"
              iconClassName="w-11 h-11"
              labelClassName="text-[#111] text-[0.72rem]"
              subtitleClassName="text-[#111]/55"
            />

            {/* CENTER: Nav links */}
            <nav
              className="flex flex-wrap gap-4 justify-center"
              aria-label="Footer navigation"
            >
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-[#111]/60 hover:text-[#111] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* RIGHT: Social icons */}
            <div className="flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="w-10 h-10 bg-[#111]/5 rounded-lg flex items-center justify-center hover:bg-[#111]/10 transition-colors text-[#111]"
                >
                  {socialIcons[social.name] ?? (
                    <span className="text-xs font-semibold">
                      {social.name.charAt(0)}
                    </span>
                  )}
                </a>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <p className="text-xs text-[#111]/30 mt-8 text-center md:text-left">
          Create a free website with Framer, the website builder loved by
          startups, designers and agencies.
        </p>
      </div>
    </footer>
  )
}
