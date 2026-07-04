import { useRef } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { TimelineContent } from '@/components/ui/timeline-animation'
import { VerticalCutReveal } from '@/components/ui/vertical-cut-reveal'
import { revealVariants } from '@/components/sections/variants'

const PASOS = [
  {
    paso: 'PASO 1',
    icono: '🛒',
    titulo: 'Haz clic en el botón',
    texto: 'Te lleva al checkout seguro de Hotmart. Pagas con tarjeta o PayPal.',
  },
  {
    paso: 'PASO 2',
    icono: '📧',
    titulo: 'Revisa tu correo',
    texto: 'Recibes el acceso automático al instante, sin esperas ni trámites.',
  },
  {
    paso: 'PASO 3',
    icono: '🔓',
    titulo: 'Desbloquea todo',
    texto: 'Libro principal + 3 bonos, listos para leer desde cualquier dispositivo.',
  },
]

export function PasosSection() {
  const ref = useRef<HTMLElement>(null)

  return (
    <section ref={ref} className="relative z-10 mx-auto max-w-4xl px-6 py-16 lg:py-24 text-center">
      <h2 className="font-display text-2xl lg:text-4xl font-bold text-white">
        <VerticalCutReveal splitBy="words" staggerDuration={0.1} containerClassName="justify-center">
          Tu acceso en menos de 2 minutos
        </VerticalCutReveal>
      </h2>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {PASOS.map((p, i) => (
          <TimelineContent key={p.paso} as="div" animationNum={i} timelineRef={ref} customVariants={revealVariants}>
            <Card className="h-full border-red/25 bg-gradient-to-b from-panel-2 to-panel">
              <CardContent className="pt-0">
                <p className="text-[10px] font-bold uppercase tracking-[3px] text-red-soft">{p.paso}</p>
                <p className="mt-3 text-4xl">{p.icono}</p>
                <h3 className="font-display mt-3 text-lg font-bold text-white">{p.titulo}</h3>
                <p className="mt-2 text-sm text-gray-300 leading-relaxed">{p.texto}</p>
              </CardContent>
            </Card>
          </TimelineContent>
        ))}
      </div>
    </section>
  )
}
