'use client'

import ScrollReveal from './ScrollReveal'
import AnimatedText from './AnimatedText'
import { blogPosts } from '@/data/blog'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { useMobilePerf } from '@/hooks/useMobilePerf'

export default function Blog() {
  const { isMobile } = useMobilePerf()

  return (
    <section id="blog" className="py-24 md:py-40 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <div style={{ fontFamily: 'var(--font-archivo)' }}>
          <AnimatedText
            text="Cloud Thoughts"
            className="text-3xl md:text-5xl font-extrabold mb-12 md:mb-16"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {blogPosts.map((post, index) => (
            <ScrollReveal key={post.title} delay={index * 0.1}>
              <motion.div
                className="group bg-[#111] rounded-[20px] overflow-hidden cursor-pointer"
                // Disable whileHover on mobile — no hover on touch devices
                whileHover={isMobile ? undefined : { scale: 1.02, boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }}
                transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111]/80 to-transparent" />
                  <div className="absolute bottom-0 p-6 md:p-8">
                    <p className="text-white/50 text-xs uppercase tracking-wider mb-2">
                      {post.date}
                    </p>
                    <h3
                      className="text-white text-xl md:text-2xl font-semibold leading-tight"
                      style={{ fontFamily: 'var(--font-archivo)' }}
                    >
                      {post.title}
                    </h3>
                    <p className="text-white/60 text-sm mt-2 line-clamp-2">
                      {post.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div style={{ fontFamily: 'var(--font-archivo)' }}>
            <AnimatedText
                text="See how we shape cloud systems with clarity, reliability, and automation— explore our insights"
              className="text-2xl md:text-4xl font-extrabold max-w-3xl mx-auto justify-center"
            />
          </div>
          <div className="flex justify-center">
            <a
              href="#blog"
              className="inline-flex items-center gap-2 mt-6 text-sm font-medium text-[#111]/60 hover:text-[#111] transition-colors"
            >
              View All Work
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
