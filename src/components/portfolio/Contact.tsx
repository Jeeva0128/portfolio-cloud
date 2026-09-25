'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import ScrollReveal from './ScrollReveal'
import AnimatedText from './AnimatedText'
import { profile } from '@/data/profile'
import { navLinks } from '@/data/socials'
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react'
import { verifyEmailDomain } from '@/app/actions/verifyEmail'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error('Please fill out all fields.')
      return
    }

    setIsSubmitting(true)
    try {
      // Validate email format on the server
      const isValidEmail = await verifyEmailDomain(form.email)
      if (!isValidEmail) {
        toast.error('Please enter a valid email address.')
        setIsSubmitting(false)
        return
      }

      const formUrl = process.env.NEXT_PUBLIC_FORMSUBMIT_URL
      if (!formUrl || formUrl.includes('your-email@example.com')) {
        toast.error('Contact form is not configured yet. Please email me directly.')
        setIsSubmitting(false)
        return
      }

      const response = await fetch(formUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _subject: `New Portfolio Message from ${form.name}`,
          _captcha: 'false',
        }),
      })

      if (response.ok) {
        toast.success('Message sent! I\'ll get back to you soon.', {
          description: 'Check your inbox — you may also get a confirmation email.',
          duration: 6000,
        })
        setForm({ name: '', email: '', message: '' })
      } else {
        const data = await response.json().catch(() => null)
        console.error('FormSubmit error:', response.status, data)
        toast.error('Something went wrong. Please try again or email me directly.', {
          description: profile.email,
        })
      }
    } catch (error) {
      console.error('Contact form error:', error)
      toast.error('Failed to send. Please email me directly.', {
        description: profile.email,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      id="contact"
      className="bg-[#111] py-24 md:py-40 px-6 md:px-12 lg:px-20 relative overflow-hidden"
    >
      {/* Background watermark */}
      <div
        className="absolute bottom-0 right-0 text-[120px] md:text-[300px] font-black text-white/[0.03] leading-none pointer-events-none select-none"
        style={{ fontFamily: 'var(--font-archivo)' }}
      >
        {profile.name}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
          {/* LEFT COLUMN (Now visually on the right on desktop) */}
          <div className="md:order-2">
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

            {/* Social Icons */}
            <div className="flex items-center gap-3 mb-12">
              <a href="https://www.linkedin.com/in/jeevanandan-cloud/" target="_blank" rel="noopener noreferrer" className="bg-white/5 hover:bg-white/10 p-3 rounded-lg transition-colors border border-white/10 text-white flex items-center justify-center">
                <Linkedin size={20} />
              </a>
              <a href="https://github.com/Jeeva0128" target="_blank" rel="noopener noreferrer" className="bg-white/5 hover:bg-white/10 p-3 rounded-lg transition-colors border border-white/10 text-white flex items-center justify-center">
                <Github size={20} />
              </a>
              <a href="https://dev.to/jeeva0128" target="_blank" rel="noopener noreferrer" className="bg-white/5 hover:bg-white/10 p-3 rounded-lg transition-colors border border-white/10 text-white flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 448 512" fill="currentColor">
                  <path d="M120.1 278.3l41.4-24.9c-3.2-12.7-8.1-23.3-14.7-31.9-6.6-8.6-15.1-12.8-25.5-12.8-12 0-21.5 5.5-28.5 16.5-7 11-10.5 25.1-10.5 42.4 0 17.5 3.5 31.7 10.5 42.7 7 11 16.5 16.5 28.5 16.5 10.6 0 19.3-4.3 25.9-13 6.6-8.7 11.4-19.4 14.5-32.1zm-82.6-9.4c0 30.6 7.6 54.1 22.8 70.5 15.2 16.4 35.7 24.6 61.5 24.6 25 0 44.8-8.1 59.4-24.4 14.6-16.3 21.9-39.7 21.9-70.2 0-30.7-7.3-54.2-21.9-70.5-14.6-16.3-34.4-24.5-59.4-24.5-25.9 0-46.4 8.2-61.5 24.6-15.2 16.4-22.8 39.8-22.8 70.5zm258.9-68.5h-50.6v194.2h125.4v-42.3h-74.8v-34h74.8v-42.3h-74.8v-33.3h74.8v-42.3zm-177.3 194.2v-194.2h-49.3v194.2h49.3zm296.8-194.2h-53l-42.6 137.9-42.6-137.9h-53l69.1 194.2h53l69.1-194.2z" />
                </svg>
              </a>
              <a href={`mailto:${profile.email}`} className="bg-white/5 hover:bg-white/10 p-3 rounded-lg transition-colors border border-white/10 text-white flex items-center justify-center">
                <Mail size={20} />
              </a>
            </div>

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
                    style={{ touchAction: 'manipulation' }}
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
                    style={{ touchAction: 'manipulation' }}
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
                    style={{ touchAction: 'manipulation' }}
                  />
                </div>
              </ScrollReveal>
              <ScrollReveal delay={0.4}>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group bg-white text-[#111] rounded-full px-8 py-4 font-semibold hover:bg-white/90 transition-colors inline-flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  <span className="inline-block transition-[letter-spacing] duration-300 ease-out group-hover:[letter-spacing:0.15em]">
                    {isSubmitting ? 'Sending...' : 'Submit'.split('').map((letter, i) => (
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

          {/* RIGHT COLUMN (Now visually on the left on desktop) */}
          <div className="md:order-1">
            <motion.h3
              className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-12"
              style={{ fontFamily: 'var(--font-archivo)' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
            >
              Engineering scalable cloud solutions.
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
