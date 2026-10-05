'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import ScrollReveal from './ScrollReveal'
import AnimatedText from './AnimatedText'
import { projects } from '@/data/projects'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import { useMobilePerf } from '@/hooks/useMobilePerf'

export default function Projects() {
  const { isMobile } = useMobilePerf()

  return (
    <section id="projects" className="py-24 md:py-40 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12 md:mb-16">
          <h2
            className="text-3xl md:text-5xl font-extrabold"
            style={{ fontFamily: 'var(--font-archivo)' }}
          >
            Featured Projects
          </h2>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#111]/60 hover:text-[#111] transition-colors"
          >
            View All Work
            <ArrowRight size={16} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {projects.map((project, index) => {
            const CardContent = (
              <motion.div
                className="group bg-[#111] rounded-[24px] overflow-hidden cursor-pointer"
                // Disable whileHover on mobile — no hover on touch devices
                whileHover={isMobile ? undefined : { scale: 1.02, boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }}
                transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-7 md:p-8">
                  <h3
                    className="text-white text-xl md:text-2xl font-semibold"
                    style={{ fontFamily: 'var(--font-archivo)' }}
                  >
                    {project.title}
                  </h3>
                  <p className="text-white/50 text-sm mt-2 uppercase tracking-wider">
                    {project.category}
                  </p>
                </div>
              </motion.div>
            );

            return (
              <ScrollReveal key={project.title} delay={index * 0.1}>
                {project.href ? (
                  <Link href={project.href} className="block w-full h-full">
                    {CardContent}
                  </Link>
                ) : (
                  CardContent
                )}
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
