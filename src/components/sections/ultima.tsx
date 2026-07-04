import { useRef } from 'react'
import { motion } from 'framer-motion'
import { TimelineContent } from '@/components/ui/timeline-animation'
import { VerticalCutReveal } from '@/components/ui/vertical-cut-reveal'
import { CtaButton, PaymentRow } from '@/components/cta-button'
import { useCountdown, accesosRestantes } from '@/hooks/use-countdown'
import { TOTAL_ACCESOS } from '@/lib/constants'
import { revealVariants } from '@/components/sections/variants'
import { assetUrl } from '@/lib/assets'

export function UltimaSection() {
  const ref = useRef<HTMLElement>(null)
  const { hours, minutes, seconds } = useCountdown()
  const restantes = accesosRestantes()

  const bloques = [
    { valor: hours, label: 'Horas' },
    { valor: minutes, label: 'Minutos' },
    { valor: seconds, label: 'Segundos' },
  ]

  return (
    <section ref={ref} className="relative z-10 mx-auto max-w-4xl px-6 py-16 lg:py-24 text-center">
      <TimelineContent as="p" animationNum={0} timelineRef={ref} customVariants={revealVariants} className="mb-2 inline-block rounded-full bg-red px-4 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
        Última oportunidad
      </TimelineContent>
      <h2 className="font-display text-2xl lg:text-4xl font-bold text-white">
        <VerticalCutReveal splitBy="words" staggerDuration={0.07} containerClassName="justify-center">
          Esta es la oportunidad que cambiará tu forma de ver la vida
        </VerticalCutReveal>
      </h2>

      <motion.img
        src={assetUrl('assets/img/paquete-libros.png')}
        alt="El Conocimiento Prohibido + 3 bonos de regalo"
        initial={{ opacity: 0, y: 60, scale: 0.9 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="mx-auto mt-10 w-full max-w-xl rounded-2xl shadow-[0_18px_60px_rgba(0,0,0,.65)]"
      />

      <TimelineContent as="div" animationNum={1} timelineRef={ref} customVariants={revealVariants} className="mt-8">
        <p className="text-sm text-gray-400 line-through">Antes $51</p>
        <p className="text-xs uppercase tracking-[3px] text-gray-300">Hoy solo</p>
        <p className="text-5xl lg:text-6xl font-black gold-text">$9,90</p>
      </TimelineContent>

      {/* Countdown grande */}
      <TimelineContent as="div" animationNum={2} timelineRef={ref} customVariants={revealVariants} className="mt-6 flex justify-center gap-3">
        {bloques.map((b) => (
          <div key={b.label} className="w-20 rounded-xl border border-red/40 bg-panel px-3 py-2.5">
            <p className="font-mono text-2xl lg:text-3xl font-black text-red-soft tabular-nums">{b.valor}</p>
            <p className="text-[10px] uppercase tracking-wider text-gray-400">{b.label}</p>
          </div>
        ))}
      </TimelineContent>

      <TimelineContent as="p" animationNum={3} timelineRef={ref} customVariants={revealVariants} className="mt-4 text-sm text-gray-300">
        🔥 Quedan <span className="font-bold text-red-soft">{restantes}</span> de {TOTAL_ACCESOS} accesos al precio de hoy
      </TimelineContent>

      <TimelineContent as="div" animationNum={4} timelineRef={ref} customVariants={revealVariants} className="mt-7">
        <CtaButton pulse className="text-sm lg:text-base">Quiero mi acceso antes de que suba →</CtaButton>
        <p className="mt-3 text-xs text-gray-400">🔒 Pago seguro vía Hotmart · Garantía de 7 días</p>
        <PaymentRow className="mt-4" />
      </TimelineContent>
    </section>
  )
}
