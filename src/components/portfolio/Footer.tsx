'use client'

import { navLinks, socials } from '@/data/socials'
import ScrollReveal from './ScrollReveal'
import type { ReactNode } from 'react'
import { Github, Linkedin, Mail } from 'lucide-react'
import BrandLogo from './BrandLogo'

const socialIcons: Record<string, ReactNode> = {
  GitHub: <Github className="w-4 h-4" />,
  LinkedIn: <Linkedin className="w-4 h-4" />,
  Email: <Mail className="w-4 h-4" />,
  'Dev.to': (
    <svg width="16" height="16" viewBox="0 0 448 512" fill="currentColor">
      <path d="M120.1 278.3l41.4-24.9c-3.2-12.7-8.1-23.3-14.7-31.9-6.6-8.6-15.1-12.8-25.5-12.8-12 0-21.5 5.5-28.5 16.5-7 11-10.5 25.1-10.5 42.4 0 17.5 3.5 31.7 10.5 42.7 7 11 16.5 16.5 28.5 16.5 10.6 0 19.3-4.3 25.9-13 6.6-8.7 11.4-19.4 14.5-32.1zm-82.6-9.4c0 30.6 7.6 54.1 22.8 70.5 15.2 16.4 35.7 24.6 61.5 24.6 25 0 44.8-8.1 59.4-24.4 14.6-16.3 21.9-39.7 21.9-70.2 0-30.7-7.3-54.2-21.9-70.5-14.6-16.3-34.4-24.5-59.4-24.5-25.9 0-46.4 8.2-61.5 24.6-15.2 16.4-22.8 39.8-22.8 70.5zm258.9-68.5h-50.6v194.2h125.4v-42.3h-74.8v-34h74.8v-42.3h-74.8v-33.3h74.8v-42.3zm-177.3 194.2v-194.2h-49.3v194.2h49.3zm296.8-194.2h-53l-42.6 137.9-42.6-137.9h-53l69.1 194.2h53l69.1-194.2z" />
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
                  className="text-base font-medium text-[#111]/70 hover:text-[#111] transition-colors"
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

        <p className="text-sm text-[#111]/40 mt-10 text-center w-full">
          © {new Date().getFullYear()} Jeevanandan. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
