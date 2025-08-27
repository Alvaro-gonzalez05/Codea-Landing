'use client'

import { motion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { Button } from './ui/button'
import { ArrowRight, Sparkles } from 'lucide-react'

export default function Hero() {
  const lightRef = useRef<HTMLDivElement | null>(null)
  const sectionRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const el = lightRef.current
    const section = sectionRef.current
    if (!el || !section) return

    let frame = 0
    const target = { x: 0, y: 0 }
    const current = { x: 0, y: 0 }

    const handleMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect()
      target.x = e.clientX - rect.left
      target.y = e.clientY - rect.top
    }

    const animate = () => {
      // interpolación suave
      current.x += (target.x - current.x) * 0.15
      current.y += (target.y - current.y) * 0.15
      el.style.transform = `translate3d(${current.x - 250}px, ${current.y - 250}px, 0)`
      frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)
    window.addEventListener('mousemove', handleMove)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('mousemove', handleMove)
    }
  }, [])
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      const offset = 80
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - offset
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  return (
    <section ref={sectionRef} id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
  {/* Subtle Background Gradient (slightly transparent to show particles) */}
  <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-black/85 to-slate-800/80 backdrop-blur-[2px]"></div>
      {/* Cursor Light Overlay */}
      <div className="absolute inset-0 pointer-events-none mix-blend-screen">
        <div
          ref={lightRef}
          className="w-[500px] h-[500px] rounded-full opacity-40 blur-3xl will-change-transform"
          style={{
            background: 'radial-gradient(circle at center, rgba(80,150,255,0.35) 0%, rgba(120,70,255,0.25) 40%, rgba(0,0,0,0) 70%)'
          }}
        />
      </div>
      
      {/* Minimal Background Shapes */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-32 left-20 w-32 h-32 bg-blue-500/5 rounded-full blur-xl"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-32 right-20 w-48 h-48 bg-purple-500/5 rounded-full blur-xl"
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-6 py-3 mb-8 backdrop-blur-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span className="text-gray-300 text-sm">Innovación Tecnológica</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl mb-8 leading-tight tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <span className="text-white">
              Transformamos
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-blue-600 bg-clip-text text-transparent">
              ideas en código
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Desarrollamos software a medida que impulsa el crecimiento de tu negocio
            con tecnologías de vanguardia.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <Button 
              onClick={() => scrollToSection('#contacto')}
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              Empezar Proyecto
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button 
              onClick={() => scrollToSection('#proyectos')}
              variant="outline"
              size="lg"
              className="border-gray-600 text-gray-300 hover:bg-white/5 hover:border-gray-500 px-8 py-4 rounded-lg transition-all duration-300"
            >
              Ver Portafolio
            </Button>
          </motion.div>

          {/* (Elemento visual eliminado según solicitud) */}
        </div>
      </div>
    </section>
  )
}