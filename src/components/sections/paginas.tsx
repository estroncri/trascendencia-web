import { useRef } from 'react'
import { TimelineContent } from '@/components/ui/timeline-animation'
import { VerticalCutReveal } from '@/components/ui/vertical-cut-reveal'
import { CtaButton } from '@/components/cta-button'
import { revealVariants } from '@/components/sections/variants'
import { assetUrl } from '@/lib/assets'

const PAGINAS = ['pagina1.jpeg', 'pagina2.jpeg', 'pagina3.jpeg', 'pagina4.jpeg']

export function PaginasSection() {
  const ref = useRef<HTMLElement>(null)

  return (
    <section ref={ref} className="relative z-10 mx-auto max-w-5xl px-6 py-16 lg:py-24 text-center">
      <h2 className="font-display text-2xl lg:text-4xl font-bold text-white">
        <VerticalCutReveal splitBy="words" staggerDuration={0.08} containerClassName="justify-center">
          Así luce el contenido real del libro
        </VerticalCutReveal>
      </h2>
      <TimelineContent as="p" animationNum={0} timelineRef={ref} customVariants={revealVariants} className="mt-3 text-sm lg:text-base text-gray-400">
        Aquí puedes ver algunas páginas reales del contenido.
      </TimelineContent>

      <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        {PAGINAS.map((img, i) => (
          <TimelineContent key={img} as="div" animationNum={1 + i} timelineRef={ref} customVariants={revealVariants}>
            <div className="group overflow-hidden rounded-xl border border-red/25 shadow-[0_15px_40px_rgba(0,0,0,.5)] transition-transform duration-300 hover:-translate-y-1.5 hover:border-red/60">
              <img
                src={assetUrl(`assets/img/${img}`)}
                alt={`Página real del libro ${i + 1}`}
                loading="lazy"
                className="w-full transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </TimelineContent>
        ))}
      </div>

      <TimelineContent as="div" animationNum={5} timelineRef={ref} customVariants={revealVariants} className="mt-10">
        <CtaButton className="text-sm lg:text-base">Quiero aprovechar la oferta →</CtaButton>
      </TimelineContent>
    </section>
  )
}
