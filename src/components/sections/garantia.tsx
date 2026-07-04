import { useRef } from 'react'
import { motion } from 'framer-motion'
import { TimelineContent } from '@/components/ui/timeline-animation'
import { revealVariants } from '@/components/sections/variants'
import { assetUrl } from '@/lib/assets'

export function GarantiaSection() {
  const ref = useRef<HTMLElement>(null)

  return (
    <section ref={ref} className="relative z-10 mx-auto max-w-2xl px-6 py-16 lg:py-24 text-center">
      <motion.img
        src={assetUrl('assets/img/garantia.png')}
        alt="Garantía de 7 días"
        initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 120, damping: 14 }}
        className="mx-auto w-44 lg:w-56 drop-shadow-[0_20px_50px_rgba(200,150,10,.25)]"
      />
      <TimelineContent as="h2" animationNum={0} timelineRef={ref} customVariants={revealVariants} className="mt-6 font-display text-2xl lg:text-4xl font-bold text-white">
        Garantía sin preguntas de 7 días
      </TimelineContent>
      <TimelineContent as="p" animationNum={1} timelineRef={ref} customVariants={revealVariants} className="mt-4 text-sm lg:text-base text-gray-300 leading-relaxed">
        Si dentro de los primeros 7 días sientes que el contenido no es para ti, escríbenos y te devolvemos el
        100% de tu dinero. Sin preguntas, sin complicaciones. El riesgo es completamente nuestro.
      </TimelineContent>
    </section>
  )
}
