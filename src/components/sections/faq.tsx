import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { TimelineContent } from '@/components/ui/timeline-animation'
import { VerticalCutReveal } from '@/components/ui/vertical-cut-reveal'
import { revealVariants } from '@/components/sections/variants'

const FAQS = [
  {
    q: '¿El acceso es inmediato?',
    a: 'Sí. Una vez realizado el pago, recibes acceso automático al contenido de inmediato.',
  },
  {
    q: '¿En qué formato se entrega el libro?',
    a: 'Formato digital PDF, listo para leer o imprimir desde cualquier dispositivo.',
  },
  {
    q: '¿Es un pago seguro?',
    a: 'Sí. Hotmart utiliza plataformas de pago seguras y certificadas para proteger tu compra.',
  },
  {
    q: '¿Puedo leerlo desde el celular?',
    a: 'Sí, puedes acceder desde celular, tablet o computador, las veces que quieras.',
  },
  {
    q: '¿Cómo sé que no es una estafa?',
    a: 'La compra se procesa por Hotmart, una de las plataformas de productos digitales más grandes de Latinoamérica. Ellos custodian tu pago y garantizan la entrega. Además tienes 7 días de garantía: si no te convence, Hotmart te devuelve el 100% de tu dinero.',
  },
  {
    q: '¿Por qué cuesta tan poco si vale $51?',
    a: 'Porque es una oferta de lanzamiento por tiempo limitado. Al ser 100% digital no hay costos de impresión ni envío, y preferimos que miles de personas accedan al conocimiento a ponerle un precio que lo vuelva inalcanzable.',
  },
  {
    q: '¿Y si lo compro y no me gusta?',
    a: 'Pides la devolución dentro de los 7 días directamente en Hotmart y recibes el 100% de tu dinero de vuelta. Sin preguntas, sin trámites eternos. El riesgo completo lo asumimos nosotros.',
  },
  {
    q: '¿Los 3 bonos de verdad vienen incluidos?',
    a: 'Sí. Al completar tu compra recibes acceso inmediato al libro principal y a los 3 bonos: la Guía de Creación de la Realidad, El Dominio de las Emociones y El Libro de Enoc. Todo en el mismo acceso.',
  },
]

export function FaqSection() {
  const ref = useRef<HTMLElement>(null)
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section ref={ref} className="relative z-10 mx-auto max-w-2xl px-6 py-16 lg:py-24">
      <h2 className="font-display text-center text-2xl lg:text-4xl font-bold text-white mb-10">
        <VerticalCutReveal splitBy="words" staggerDuration={0.1} containerClassName="justify-center">
          ¿Todavía tienes dudas?
        </VerticalCutReveal>
      </h2>

      <div className="space-y-3">
        {FAQS.map((faq, i) => (
          <TimelineContent key={faq.q} as="div" animationNum={Math.min(i, 4)} timelineRef={ref} customVariants={revealVariants}>
            <div className="overflow-hidden rounded-xl border border-red/25 bg-panel">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between px-5 py-4 text-left text-sm lg:text-base font-bold text-white transition-colors hover:text-red-soft"
              >
                {faq.q}
                <motion.span
                  animate={{ rotate: open === i ? 45 : 0 }}
                  className="ml-3 text-red-soft text-xl leading-none"
                >
                  +
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <p className="px-5 pb-4 text-sm text-gray-300 leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </TimelineContent>
        ))}
      </div>
    </section>
  )
}
