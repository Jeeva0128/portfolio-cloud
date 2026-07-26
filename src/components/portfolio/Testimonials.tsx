'use client'

import ScrollReveal from './ScrollReveal'
import AnimatedText from './AnimatedText'
import { testimonials } from '@/data/testimonials'
import { Quote } from 'lucide-react'

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-40 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <div style={{ fontFamily: 'var(--font-archivo)' }}>
          <AnimatedText
            text="Testimonials"
            className="text-3xl md:text-5xl font-extrabold mb-12 md:mb-16"
            as="h2"
          />
        </div>

        <div
          className="scrollbar-hide flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          <style>{`.scrollbar-hide::-webkit-scrollbar{display:none}`}</style>
          {testimonials.map((testimonial, index) => (
            <ScrollReveal key={testimonial.name} delay={index * 0.1}>
              <div className="min-w-[300px] md:min-w-[400px] bg-[#11111110] rounded-[20px] p-8 snap-start flex-shrink-0">
                <Quote size={32} className="text-[#eb4d6d] mb-4 opacity-30" />
                <p className="text-lg md:text-xl leading-relaxed text-[#111] mb-6">
                  {testimonial.quote}
                </p>
                <div className="w-12 h-[2px] bg-[#111]/20 mb-6" />
                <p
                  className="font-semibold text-base"
                  style={{ fontFamily: 'var(--font-archivo)' }}
                >
                  {testimonial.name}
                </p>
                <p className="text-sm text-[#111]/50 mt-1">
                  {testimonial.role}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
