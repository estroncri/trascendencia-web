import { useRef } from 'react'
import { TimelineContent } from '@/components/ui/timeline-animation'
import { VerticalCutReveal } from '@/components/ui/vertical-cut-reveal'
import { revealVariants } from '@/components/sections/variants'

export function PreguntaSection() {
  const ref = useRef<HTMLElement>(null)

  return (
    <section ref={ref} className="relative z-10 mx-auto max-w-3xl px-6 py-20 lg:py-28 text-center">
      <TimelineContent as="p" animationNum={0} timelineRef={ref} customVariants={revealVariants} className="mb-2 text-xs tracking-[3px] uppercase text-red-soft">
        La pregunta que lo cambia todo
      </TimelineContent>
      <h2 className="font-display text-2xl lg:text-4xl font-bold text-white">
        <VerticalCutReveal splitBy="words" staggerDuration={0.08} containerClassName="justify-center">
          ¿Por qué muchas enseñanzas antiguas se escribieron en símbolos?
        </VerticalCutReveal>
      </h2>
      <TimelineContent as="p" animationNum={1} timelineRef={ref} customVariants={revealVariants} className="mt-6 text-sm lg:text-base text-gray-300 leading-relaxed">
        Durante siglos, muchas enseñanzas espirituales no fueron escritas de forma literal. Fueron expresadas mediante{' '}
        <strong className="text-red-soft">símbolos, metáforas y representaciones ocultas</strong>.
      </TimelineContent>
      <TimelineContent as="p" animationNum={2} timelineRef={ref} customVariants={revealVariants} className="mt-4 text-sm lg:text-base text-gray-300 leading-relaxed">
        El problema es que hoy la mayoría de las personas lee estos textos sin entender su verdadero significado.
      </TimelineContent>
      <TimelineContent as="p" animationNum={3} timelineRef={ref} customVariants={revealVariants} className="mt-4 text-sm lg:text-base text-gray-100 leading-relaxed font-semibold">
        Este libro reúne y explica esas conexiones para que puedas analizarlas desde una nueva perspectiva.
      </TimelineContent>
    </section>
  )
}
