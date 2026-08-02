'use client'

import ScrollReveal from './ScrollReveal'
import AnimatedText from './AnimatedText'
import { testimonials } from '@/data/testimonials'

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-40 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <div style={{ fontFamily: 'var(--font-archivo)' }}>
          <AnimatedText
            text="Technical Highlights"
            className="text-3xl md:text-5xl font-extrabold mb-12 md:mb-16"
            as="h2"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <ScrollReveal key={testimonial.title} delay={index * 0.1} className="h-full flex">
              <div className="w-full bg-[#111] text-white rounded-[24px] p-8 md:p-10 border border-white/5 hover:border-white/10 hover:shadow-[0_20px_40px_rgba(0,0,0,0.3)] transition-all duration-300 flex flex-col justify-between h-full">
                <div className="flex-grow">
                  <div className="mb-4 h-8" aria-hidden="true" />
                  <p
                    className="font-semibold text-lg md:text-xl text-white/90 mb-5"
                    style={{ fontFamily: 'var(--font-archivo)' }}
                  >
                    {testimonial.title}
                  </p>
                  <p className="text-xl md:text-2xl leading-relaxed text-white mb-7">
                    "{testimonial.body}"
                  </p>
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/40 mb-3 font-mono">
                    Highlights
                  </p>
                  <p className="text-sm md:text-base text-white/80 mb-7 font-mono leading-relaxed">
                    {testimonial.highlights.map((highlight) => highlight).join(' • ')}
                  </p>
                </div>
                <div>
                  <div className="w-12 h-[1px] bg-white/20 mb-6" />
                  <p
                    className="text-sm text-white/50"
                    style={{ fontFamily: 'var(--font-archivo)' }}
                  >
                    {testimonial.footer}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
