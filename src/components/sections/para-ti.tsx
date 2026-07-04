import { useRef } from 'react'
import { TimelineContent } from '@/components/ui/timeline-animation'
import { VerticalCutReveal } from '@/components/ui/vertical-cut-reveal'
import { CtaButton } from '@/components/cta-button'
import { revealVariants } from '@/components/sections/variants'

const PUNTOS = [
  <>Sientes que los textos antiguos <strong className="text-red-soft">esconden algo más</strong> de lo que te enseñaron</>,
  <>Has leído sobre espiritualidad pero todo se queda en <strong className="text-red-soft">frases bonitas sin profundidad</strong></>,
  <>Quieres entender el <strong className="text-red-soft">simbolismo real</strong> detrás de la Biblia, los chakras y las tradiciones</>,
  <>Buscas conocimiento <strong className="text-red-soft">estructurado y con referencias</strong>, no contenido reciclado de internet</>,
  <>Estás listo para <strong className="text-red-soft">cuestionar lo que siempre diste por hecho</strong></>,
]

export function ParaTiSection() {
  const ref = useRef<HTMLElement>(null)

  return (
    <section ref={ref} className="relative z-10 mx-auto max-w-2xl px-6 py-16 lg:py-24 text-center">
      <h2 className="font-display text-2xl lg:text-4xl font-bold text-white">
        <VerticalCutReveal splitBy="words" staggerDuration={0.1} containerClassName="justify-center">
          Este libro es para ti si…
        </VerticalCutReveal>
      </h2>

      <ul className="mt-8 space-y-3 text-left">
        {PUNTOS.map((punto, i) => (
          <TimelineContent key={i} as="li" animationNum={i} timelineRef={ref} customVariants={revealVariants}>
            <div className="flex items-start gap-3 rounded-xl border border-red/20 bg-panel/80 px-4 py-3">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-content-center rounded-full bg-red text-[11px] font-black text-white">✓</span>
              <span className="text-sm lg:text-base text-gray-200 leading-relaxed">{punto}</span>
            </div>
          </TimelineContent>
        ))}
      </ul>

      <TimelineContent as="div" animationNum={5} timelineRef={ref} customVariants={revealVariants} className="mt-9">
        <CtaButton className="text-sm lg:text-base">Esto es para mí →</CtaButton>
      </TimelineContent>
    </section>
  )
}
