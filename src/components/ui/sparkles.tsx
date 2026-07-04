'use client'

import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

interface SparklesProps {
  density?: number
  direction?: 'top' | 'bottom'
  speed?: number
  color?: string
  size?: { min?: number; max?: number }
  opacity?: { min?: number; max?: number }
  className?: string
}

interface Particle {
  x: number
  y: number
  r: number
  vy: number
  o: number
  tw: number
}

export function Sparkles({
  density = 800,
  direction = 'bottom',
  speed = 1,
  color = '#FFFFFF',
  size = { min: 0.4, max: 1.6 },
  opacity = { min: 0.15, max: 0.9 },
  className,
}: SparklesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let particles: Particle[] = []
    let frameId: number

    const rand = (min: number, max: number) => Math.random() * (max - min) + min

    function resize() {
      const rect = canvas!.getBoundingClientRect()
      width = canvas!.width = rect.width
      height = canvas!.height = rect.height
      // density está calibrada como "partículas por millón de px²", igual que tsparticles
      const count = Math.min(1200, Math.floor((width * height * (density / 800)) / 1000))
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: rand(size.min ?? 0.4, size.max ?? 1.6),
        vy: rand(0.15, 0.7) * speed * (direction === 'bottom' ? 1 : -1),
        o: rand(opacity.min ?? 0.15, opacity.max ?? 0.9),
        tw: Math.random() * Math.PI * 2,
      }))
    }

    function draw(t: number) {
      ctx!.clearRect(0, 0, width, height)
      particles.forEach((p) => {
        p.y += p.vy
        p.tw += 0.03
        if (direction === 'bottom' && p.y > height + 3) {
          p.y = -3
          p.x = Math.random() * width
        } else if (direction === 'top' && p.y < -3) {
          p.y = height + 3
          p.x = Math.random() * width
        }
        const twinkle = 0.6 + 0.4 * Math.sin(p.tw + t / 900)
        ctx!.globalAlpha = p.o * twinkle
        ctx!.beginPath()
        ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx!.fillStyle = color
        ctx!.fill()
      })
      ctx!.globalAlpha = 1
      frameId = requestAnimationFrame(draw)
    }

    resize()
    frameId = requestAnimationFrame(draw)
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    return () => {
      ro.disconnect()
      cancelAnimationFrame(frameId)
    }
  }, [density, direction, speed, color, size.min, size.max, opacity.min, opacity.max])

  return <canvas ref={canvasRef} className={cn('pointer-events-none', className)} />
}

export default Sparkles
