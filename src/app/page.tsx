'use client'

import SmoothScroller from '@/components/portfolio/SmoothScroller'
import Navbar from '@/components/portfolio/Navbar'
import Hero from '@/components/portfolio/Hero'
import About from '@/components/portfolio/About'
import TextReveal from '@/components/portfolio/TextReveal'
import Services from '@/components/portfolio/Services'
import Projects from '@/components/portfolio/Projects'
import Testimonials from '@/components/portfolio/Testimonials'
import Blog from '@/components/portfolio/Blog'
import Contact from '@/components/portfolio/Contact'
import Footer from '@/components/portfolio/Footer'

export default function Home() {
  return (
    <SmoothScroller>
      <div className="noise-bg">
        <Navbar />
        <main>
          <Hero />
          <About />
          <TextReveal text="From architecture to scale. Building secure, resilient cloud infrastructure that drives innovation." />
          <Services />
          <Projects />
          <Testimonials />
          <Blog />
          <Contact />
        </main>
        <Footer />
      </div>
    </SmoothScroller>
  )
}
