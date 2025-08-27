'use client'

import { useEffect, useRef } from 'react'

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const config = {
      baseParticles: 55, // número base (se ajustará con el tamaño)
      maxDistance: 140,
      cursorRadius: 160,
      speed: 0.25,
      lineOpacity: 0.15,
    }

    const dpr = window.devicePixelRatio || 1
    const resize = () => {
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      canvas.style.width = window.innerWidth + 'px'
      canvas.style.height = window.innerHeight + 'px'
      ctx.setTransform(1,0,0,1,0,0)
      ctx.scale(dpr, dpr)
      // Recalcular número de partículas según área (limitando máximo)
      const area = window.innerWidth * window.innerHeight
      particleCount = Math.min(
        Math.round(config.baseParticles * (area / (1280 * 720))),
        120
      )
      if (particles.length > particleCount) particles.length = particleCount
      while (particles.length < particleCount) particles.push(createParticle())
    }

    interface Particle {
      x: number
      y: number
      vx: number
      vy: number
      size: number
      color: string
    }

    const colors = ['#3b82f6', '#8b5cf6', '#06b6d4', '#10b981']
    const particles: Particle[] = []
    let particleCount = config.baseParticles
    const rand = (min: number, max: number) => Math.random() * (max - min) + min

    const createParticle = (): Particle => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: rand(-config.speed, config.speed),
      vy: rand(-config.speed, config.speed),
      size: rand(0.6, 2.2),
      color: colors[Math.floor(Math.random() * colors.length)],
    })

    for (let i = 0; i < particleCount; i++) particles.push(createParticle())

    const mouse = { x: -9999, y: -9999, active: false }
    const handleMove = (e: MouseEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      mouse.active = true
    }
    const handleLeave = () => {
      mouse.x = -9999; mouse.y = -9999; mouse.active = false
    }

    let animationId: number
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.save()
      // Dibujar partículas
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy
        // Envolver bordes (wrap)
        if (p.x < -20) p.x = window.innerWidth + 20
        else if (p.x > window.innerWidth + 20) p.x = -20
        if (p.y < -20) p.y = window.innerHeight + 20
        else if (p.y > window.innerHeight + 20) p.y = -20

        // Atracción/repulsión ligera con el cursor
        if (mouse.active) {
          const dx = p.x - mouse.x
          const dy = p.y - mouse.y
            const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < config.cursorRadius) {
            // efecto de leve repulsión
            const force = (config.cursorRadius - dist) / config.cursorRadius * 0.03
            p.vx += (dx / dist) * force
            p.vy += (dy / dist) * force
            // limitar velocidad
            const maxV = 0.6
            p.vx = Math.max(-maxV, Math.min(maxV, p.vx))
            p.vy = Math.max(-maxV, Math.min(maxV, p.vy))
          }
        }

        ctx.beginPath()
        ctx.fillStyle = p.color + 'cc'
        ctx.shadowBlur = 8
        ctx.shadowColor = p.color
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()
      }

      // Líneas de conexión
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i]
          const b = particles[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist2 = dx * dx + dy * dy
          const maxD = config.maxDistance
          if (dist2 < maxD * maxD) {
            const dist = Math.sqrt(dist2)
            const alpha = (1 - dist / maxD) * config.lineOpacity
            ctx.strokeStyle = `rgba(120,150,255,${alpha})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }

      // Halo cursor
      if (mouse.active) {
        const grd = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 80)
        grd.addColorStop(0, 'rgba(120,120,255,0.25)')
        grd.addColorStop(1, 'rgba(120,120,255,0)')
        ctx.beginPath()
        ctx.fillStyle = grd
        ctx.arc(mouse.x, mouse.y, 80, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.restore()
      animationId = requestAnimationFrame(tick)
    }
    tick()

    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', handleMove)
    window.addEventListener('mouseleave', handleLeave)
    resize()

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('mouseleave', handleLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 pointer-events-none select-none"
      style={{ opacity: 0.55 }}
    />
  )
}