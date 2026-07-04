import { useRef, useState, useEffect } from 'react'
import { useInView } from 'motion/react'
import NumberFlow from '@number-flow/react'
import { Sparkles } from '@/components/ui/sparkles'
import { TimelineContent } from '@/components/ui/timeline-animation'
import { VerticalCutReveal } from '@/components/ui/vertical-cut-reveal'
import { CtaButton } from '@/components/cta-button'
import { revealVariants } from '@/components/sections/variants'

const ITEMS = [
  { nombre: 'El Conocimiento Prohibido', valor: 15 },
  { nombre: 'Guía Creación de la Realidad', valor: 15 },
  { nombre: 'El Dominio de las Emociones', valor: 12 },
  { nombre: 'Libro de Enoc', valor: 9 },
]

export function ValorSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -30% 0px' })
  const [precio, setPrecio] = useState(51)

  // Al entrar en vista: mostrar $51 y "desplomarse" a $9,90
  useEffect(() => {
    if (inView) {
      const t = setTimeout(() => setPrecio(9.9), 1600)
      return () => clearTimeout(t)
    }
  }, [inView])

  return (
    <div ref={ref} className="relative z-10 overflow-hidden py-16 lg:py-24">
      {/* Fondo: grilla + sparkles + resplandor rojo */}
      <TimelineContent
        animationNum={5}
        timelineRef={ref}
        customVariants={revealVariants}
        className="absolute top-0 left-0 right-0 h-full overflow-hidden [mask-image:radial-gradient(60%_60%,white,transparent)]"
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e01e1e22_1px,transparent_1px),linear-gradient(to_bottom,#3a0a0a01_1px,transparent_1px)] bg-[size:70px_80px]"></div>
        <Sparkles
          density={1400}
          direction="bottom"
          speed={1}
          color="#ff6b6b"
          className="absolute inset-x-0 bottom-0 h-full w-full [mask-image:radial-gradient(50%_50%,white,transparent_85%)]"
        />
      </TimelineContent>
      <div
        className="absolute top-0 left-[15%] right-[15%] h-full"
        style={{
          backgroundImage: 'radial-gradient(circle at center, #e01e1e 0%, transparent 70%)',
          opacity: 0.18,
        }}
      />

      <section className="relative mx-auto max-w-xl px-6 text-center">
        <h2 className="font-display text-2xl lg:text-4xl font-bold text-white">
          <VerticalCutReveal splitBy="words" staggerDuration={0.08} containerClassName="justify-center">
            Valor total de lo que recibirás hoy
          </VerticalCutReveal>
        </h2>

        <div className="mt-8 overflow-hidden rounded-2xl border border-red/30 bg-black/60 backdrop-blur-sm">
          {ITEMS.map((item, i) => (
            <TimelineContent key={item.nombre} as="div" animationNum={i} timelineRef={ref} customVariants={revealVariants}>
              <div className="flex items-center justify-between border-b border-red/15 px-5 py-3.5 text-sm lg:text-base">
                <span className="text-gray-200">{item.nombre}</span>
                <span className="font-bold text-gold-bright">${item.valor}</span>
              </div>
            </TimelineContent>
          ))}
          <TimelineContent as="div" animationNum={4} timelineRef={ref} customVariants={revealVariants}>
            <div className="flex items-center justify-between px-5 py-3.5 text-sm lg:text-base bg-red-deep/20">
              <span className="font-bold text-white">Valor total del paquete</span>
              <span className="font-black text-gray-400 line-through text-lg">$51</span>
            </div>
          </TimelineContent>
        </div>

        <TimelineContent as="p" animationNum={5} timelineRef={ref} customVariants={revealVariants} className="mt-8 text-sm uppercase tracking-[3px] text-gray-300">
          Pero hoy puedes obtener todo por
        </TimelineContent>

        <p className="mt-2 text-6xl lg:text-7xl font-black text-gold-bright drop-shadow-[0_0_30px_rgba(245,208,96,.35)]">
          $
          <NumberFlow
            value={precio}
            format={{ minimumFractionDigits: precio === 9.9 ? 2 : 0, maximumFractionDigits: 2 }}
            transformTiming={{ duration: 900, easing: 'ease-out' }}
            className="tabular-nums"
          />
        </p>

        <TimelineContent as="div" animationNum={6} timelineRef={ref} customVariants={revealVariants} className="mt-8">
          <CtaButton pulse className="text-sm lg:text-base">Desbloquear conocimiento →</CtaButton>
          <p className="mt-3 text-xs text-gray-400">Más de 42.300 lectores ya accedieron a este pack.</p>
        </TimelineContent>
      </section>
    </div>
  )
}
