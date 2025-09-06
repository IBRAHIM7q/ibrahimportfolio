'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Preloader from '@/components/portfolio/Preloader'
import Header from '@/components/portfolio/Header'
import Hero from '@/components/portfolio/Hero'
import Projects from '@/components/portfolio/Projects'
import About from '@/components/portfolio/About'
import Contact from '@/components/portfolio/Contact'
import Footer from '@/components/portfolio/Footer'
import MouseCursor from '@/components/portfolio/MouseCursor'
import FloatingParticles from '@/components/portfolio/FloatingParticles'

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Add smooth scrolling behavior
    document.documentElement.style.scrollBehavior = 'smooth'
    
    return () => {
      document.documentElement.style.scrollBehavior = 'auto'
    }
  }, [])

  const handlePreloaderComplete = () => {
    setIsLoading(false)
  }

  return (
    <div className="min-h-screen bg-background">
      <FloatingParticles />
      <MouseCursor />
      <Preloader onComplete={handlePreloaderComplete} />
      
      <AnimatePresence>
        {!isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <Header />
            <main>
              <Hero />
              <Projects />
              <About />
              <Contact />
            </main>
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}