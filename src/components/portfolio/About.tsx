'use client'

import ScrollReveal from './ScrollReveal'
import { profile } from '@/data/profile'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import { motion } from 'framer-motion'

const PROFILE_IMAGE =
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&h=800&fit=crop&crop=face'

const EASE: [number, number, number, number] = [0.25, 1, 0.5, 1]

export default function About() {
  return (
    <section id="about" className="relative py-32 md:py-48 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Greeting */}
        <ScrollReveal>
          <p
            className="text-3xl md:text-5xl font-bold mb-12 md:mb-20 leading-none"
            style={{ fontFamily: 'var(--font-archivo), Archivo, sans-serif' }}
          >
            {profile.greeting}
          </p>
        </ScrollReveal>

        {/* 3-column editorial layout: text - image - text */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-10 md:gap-16 items-end">
          {/* Left column: intro text */}
          <ScrollReveal delay={0.1}>
            <p className="font-semibold text-xl md:text-2xl leading-relaxed">
              {profile.intro}
            </p>
          </ScrollReveal>

          {/* Center column: portrait image */}
          <ScrollReveal delay={0.2}>
            <motion.div
              className="relative w-[200px] md:w-[300px] aspect-[3/4] rounded-[20px] overflow-hidden -order-1 md:order-2 mx-auto md:mx-0"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              <Image
                src={PROFILE_IMAGE}
                alt={`${profile.firstName} portrait`}
                fill
                className="object-cover"
                unoptimized
              />
            </motion.div>
          </ScrollReveal>

          {/* Right column: description text */}
          <ScrollReveal delay={0.3}>
            <p className="text-base md:text-lg text-[#111]/60 leading-relaxed">
              {profile.description}
            </p>
          </ScrollReveal>
        </div>

        {/* CTA */}
        <ScrollReveal delay={0.4}>
          <button
            type="button"
            className="mt-16 md:mt-20 group inline-flex items-center gap-3 bg-[#111] text-white px-8 py-4 rounded-full font-medium transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
            style={{ fontFamily: 'var(--font-inter), Inter, sans-serif' }}
          >
            Get Started
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </ScrollReveal>
      </div>
    </section>
  )
}
