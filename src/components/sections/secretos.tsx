import { useRef } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { TimelineContent } from '@/components/ui/timeline-animation'
import { VerticalCutReveal } from '@/components/ui/vertical-cut-reveal'
import { revealVariants } from '@/components/sections/variants'

const SECRETOS = [
  {
    num: '01',
    title: 'El simbolismo oculto frente a tus ojos',
    text: 'Muchos textos antiguos no fueron escritos de forma literal. Usan símbolos y metáforas con significados profundos que la mayoría pasa por alto. Aprenderás a observarlos desde una perspectiva diferente.',
  },
  {
    num: '02',
    title: 'La conexión entre la mente y lo antiguo',
    text: 'Diferentes culturas han hablado durante siglos sobre la conciencia, la mente y el desarrollo interior. Explorarás cómo se relacionan entre sí cuando se analizan desde un enfoque simbólico.',
  },
  {
    num: '03',
    title: 'Por qué se escribió en lenguaje simbólico',
    text: 'Algunas enseñanzas se transmitían mediante símbolos para que solo quienes buscaban comprender más profundamente pudieran interpretarlas. Este libro reúne y explica esas interpretaciones.',
  },
]

export function SecretosSection() {
  const ref = useRef<HTMLElement>(null)

  return (
    <section ref={ref} className="relative z-10 mx-auto max-w-5xl px-6 py-16 lg:py-24">
      <div className="text-center mb-10">
        <h2 className="font-display text-2xl lg:text-4xl font-bold text-white">
          <VerticalCutReveal splitBy="words" staggerDuration={0.08} containerClassName="justify-center">
            3 secretos que descubrirás dentro del libro
          </VerticalCutReveal>
        </h2>
        <TimelineContent as="p" animationNum={0} timelineRef={ref} customVariants={revealVariants} className="mt-3 text-sm lg:text-base text-gray-400">
          Conocimiento que estuvo frente a tus ojos toda la vida, ahora explicado con claridad.
        </TimelineContent>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {SECRETOS.map((s, i) => (
          <TimelineContent key={s.num} as="div" animationNum={1 + i} timelineRef={ref} customVariants={revealVariants}>
            <Card className="h-full border-red/25 bg-gradient-to-b from-panel-2 to-panel transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-red/60 hover:shadow-[0_20px_50px_rgba(224,30,30,.15)]">
              <CardContent className="pt-0">
                <p className="font-mono text-red-soft text-sm mb-2">
                  <span className="text-3xl font-black red-text">{s.num}</span>{' '}
                  <span className="text-[10px] uppercase tracking-[3px]">Secreto</span>
                </p>
                <h3 className="font-display text-lg lg:text-xl font-bold text-white mb-3">{s.title}</h3>
                <p className="text-sm text-gray-300 leading-relaxed">{s.text}</p>
              </CardContent>
            </Card>
          </TimelineContent>
        ))}
      </div>
    </section>
  )
}
