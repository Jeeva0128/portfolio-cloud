'use client'

import { motion } from 'framer-motion'
import ScrollReveal from './ScrollReveal'
import AnimatedText from './AnimatedText'
import { services } from '@/data/services'

// Consistent easing used across the portfolio animations.
const EASE: [number, number, number, number] = [0.25, 1, 0.5, 1]

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-40 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Eyebrow label */}
        <ScrollReveal>
          <p className="text-xs md:text-sm uppercase tracking-widest text-[#111]/50 mb-4">
            Services
          </p>
        </ScrollReveal>

        {/* Heading — animated word reveal */}
        <AnimatedText
          text="From idea to launch."
          className="text-4xl md:text-6xl lg:text-7xl font-archivo font-extrabold leading-tight mb-6"
        />

        {/* Description */}
        <ScrollReveal delay={0.1}>
          <p className="text-base md:text-lg max-w-2xl text-[#111]/60 leading-relaxed mb-16">
            Clean, scalable digital products built to move fast, stay simple,
            and perform in real-world use, driven by clarity, structured
            systems, and intentional design.
          </p>
        </ScrollReveal>

        {/* Service cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ScrollReveal
              key={service.title}
              delay={index * 0.1}
              className="h-full"
            >
              <motion.div
                whileHover={{ y: -4, boxShadow: '0 20px 40px rgba(0,0,0,0.18)' }}
                transition={{ duration: 0.3, ease: EASE }}
                className="bg-[#111] rounded-[20px] p-6 md:p-8 h-full flex flex-col"
              >
                <h3 className="text-white text-xl md:text-2xl font-semibold font-archivo mb-6">
                  {service.title}
                </h3>

                <ul className="space-y-3">
                  {service.items.map((item) => (
                    <li
                      key={item.name}
                      className="text-white/70 text-sm md:text-base flex items-center gap-3"
                    >
                      <span className="w-1.5 h-1.5 bg-[#eb4d6d] rounded-full shrink-0" />
                      {item.name}
                    </li>
                  ))}
                </ul>

                {service.labels.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-6">
                    {service.labels.map((label) => (
                      <span
                        key={label}
                        className="text-[10px] md:text-xs text-white/40 border border-white/10 rounded-full px-3 py-1 uppercase tracking-wider"
                      >
                        {label}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
