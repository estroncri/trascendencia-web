import { useRef } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { TimelineContent } from '@/components/ui/timeline-animation'
import { VerticalCutReveal } from '@/components/ui/vertical-cut-reveal'
import { CtaButton } from '@/components/cta-button'
import { revealVariants } from '@/components/sections/variants'
import { assetUrl } from '@/lib/assets'

const BONOS = [
  {
    num: 'Bonus #1',
    title: 'Guía Definitiva para la Creación de la Realidad',
    precio: '$15',
    img: 'guiarealidad.png',
  },
  {
    num: 'Bonus #2',
    title: 'El Dominio de las Emociones',
    precio: '$12',
    img: 'domemociones.png',
  },
  {
    num: 'Bonus #3',
    title: 'El Libro de Enoc (Canon de la Biblia)',
    precio: '$9',
    img: 'ldenoc.png',
  },
]

export function BonosSection() {
  const ref = useRef<HTMLElement>(null)

  return (
    <section ref={ref} className="relative z-10 mx-auto max-w-5xl px-6 py-16 lg:py-24 text-center">
      <TimelineContent as="p" animationNum={0} timelineRef={ref} customVariants={revealVariants} className="mb-2 inline-block rounded-full bg-red px-4 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
        Solo por hoy
      </TimelineContent>
      <h2 className="font-display text-2xl lg:text-4xl font-bold text-white">
        <VerticalCutReveal splitBy="words" staggerDuration={0.07} containerClassName="justify-center">
          Accede ya mismo y obtén los 3 bonos gratis de regalo
        </VerticalCutReveal>
      </h2>
      <TimelineContent as="p" animationNum={1} timelineRef={ref} customVariants={revealVariants} className="mt-3 text-sm lg:text-base text-gray-400">
        El Conocimiento Prohibido + 3 bonos gratis. No te vas a perder esta oferta, ¿verdad?
      </TimelineContent>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {BONOS.map((bono, i) => (
          <TimelineContent key={bono.num} as="div" animationNum={2 + i} timelineRef={ref} customVariants={revealVariants}>
            <Card className="h-full overflow-hidden border-red/25 bg-gradient-to-b from-panel-2 to-panel py-0 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-red/60 hover:shadow-[0_25px_60px_rgba(224,30,30,.18)]">
              <div className="bg-gradient-to-b from-red-deep/40 to-transparent p-6">
                <img
                  src={assetUrl(`assets/img/${bono.img}`)}
                  alt={bono.title}
                  loading="lazy"
                  className="mx-auto h-48 lg:h-56 object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,.6)] transition-transform duration-500 hover:scale-105"
                />
              </div>
              <CardContent className="pb-6">
                <p className="text-[10px] font-bold uppercase tracking-[3px] text-red-soft">{bono.num}</p>
                <h3 className="font-display mt-1.5 text-base lg:text-lg font-bold text-white leading-snug">{bono.title}</h3>
                <p className="mt-3 text-sm">
                  <span className="text-gray-500 line-through mr-2">{bono.precio}</span>
                  <span className="rounded-full bg-gold px-3 py-0.5 text-xs font-black uppercase text-black">Gratis</span>
                </p>
              </CardContent>
            </Card>
          </TimelineContent>
        ))}
      </div>

      <TimelineContent as="div" animationNum={6} timelineRef={ref} customVariants={revealVariants} className="mt-10">
        <CtaButton pulse className="text-sm lg:text-base">¡Quiero aprovechar la oferta! →</CtaButton>
      </TimelineContent>
    </section>
  )
}
