'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import ScrollReveal from './ScrollReveal'
import AnimatedText from './AnimatedText'
import { profile } from '@/data/profile'
import { navLinks, socials } from '@/data/socials'
import { ArrowUpRight } from 'lucide-react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
  }

  return (
    <section
      id="contact"
      className="bg-[#111] py-24 md:py-40 px-6 md:px-12 lg:px-20 relative overflow-hidden"
    >
      {/* Background watermark */}
      <div
        className="absolute bottom-0 right-0 text-[200px] md:text-[300px] font-black text-white/[0.03] leading-none pointer-events-none select-none"
        style={{ fontFamily: 'var(--font-archivo)' }}
      >
        {profile.name}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
          {/* LEFT COLUMN */}
          <div>
            <div style={{ fontFamily: 'var(--font-archivo)' }}>
              <AnimatedText
                text="Let's talk."
                className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-none mb-8"
              />
            </div>
            <p className="text-white/50 text-base md:text-lg leading-relaxed mb-12">
              Have a project or need help? Fill out the form, and we&apos;ll get
              back to you soon.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <ScrollReveal delay={0.1}>
                <div>
                  <label className="text-white/30 text-xs uppercase tracking-widest mb-2 block">
                    Name
                  </label>
                  <input
                    type="text"
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-white/20 focus:border-[#eb4d6d] focus:outline-none transition-colors"
                  />
                </div>
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <div>
                  <label className="text-white/30 text-xs uppercase tracking-widest mb-2 block">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="Your email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-white/20 focus:border-[#eb4d6d] focus:outline-none transition-colors"
                  />
                </div>
              </ScrollReveal>
              <ScrollReveal delay={0.3}>
                <div>
                  <label className="text-white/30 text-xs uppercase tracking-widest mb-2 block">
                    Your Project
                  </label>
                  <textarea
                    placeholder="Tell us about your project"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 h-32 resize-none text-white placeholder:text-white/20 focus:border-[#eb4d6d] focus:outline-none transition-colors"
                  />
                </div>
              </ScrollReveal>
              <ScrollReveal delay={0.4}>
                <button
                  type="submit"
                  className="group bg-white text-[#111] rounded-full px-8 py-4 font-semibold hover:bg-white/90 transition-colors inline-flex items-center gap-2"
                >
                  <span className="inline-block transition-[letter-spacing] duration-300 ease-out group-hover:[letter-spacing:0.15em]">
                    {'Submit'.split('').map((letter, i) => (
                      <span key={i} className="inline-block">
                        {letter}
                      </span>
                    ))}
                  </span>
                  <ArrowUpRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </button>
              </ScrollReveal>
            </form>
          </div>

          {/* RIGHT COLUMN */}
          <div>
            <motion.h3
              className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-12"
              style={{ fontFamily: 'var(--font-archivo)' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
            >
              Scaling Start-ups for Growth.
            </motion.h3>

            <ScrollReveal delay={0.1}>
              <p className="text-xs uppercase tracking-widest text-white/30 mb-4">
                /Quick links
              </p>
              <div className="flex flex-wrap gap-3">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="bg-white text-[#111] rounded-full px-5 py-2.5 text-sm font-medium hover:bg-white/80 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="text-xs uppercase tracking-widest text-white/30 mt-12 mb-4">
                /Contact
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="text-white/60 text-lg hover:text-white transition-colors"
              >
                {profile.email}
              </a>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
