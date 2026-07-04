import { motion } from 'framer-motion'
import { LampContainer } from '@/components/ui/lamp'

const ITEMS = [
  {
    title: 'El simbolismo oculto que siempre estuvo ahí',
    text: 'Identifica símbolos y significados en textos antiguos, tradiciones espirituales y representaciones que la mayoría ignora.',
  },
  {
    title: 'Cómo funcionan la mente y la conciencia',
    text: 'Comprende conceptos sobre la percepción, la conciencia y el despertar de la mente que distintas culturas han transmitido.',
  },
  {
    title: 'Enseñanzas antiguas explicadas con claridad',
    text: 'Ideas transmitidas durante siglos mediante símbolos y metáforas, ahora organizadas para analizar y reflexionar.',
  },
  {
    title: 'Conexiones entre espíritu, mente y conocimiento',
    text: 'Descubre cómo distintas tradiciones comparten principios similares sobre la mente, la percepción y la realidad.',
  },
]

export function AprenderasSection() {
  return (
    <LampContainer className="min-h-[110vh]">
      <motion.p
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.7, ease: 'easeInOut' }}
        className="text-xs tracking-[3px] uppercase text-red-soft"
      >
        ¿Qué aprenderás dentro de
      </motion.p>
      <motion.h2
        initial={{ opacity: 0.5, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8, ease: 'easeInOut' }}
        className="mt-2 font-display bg-gradient-to-br from-white via-red-soft to-red py-2 bg-clip-text text-center text-3xl font-bold tracking-tight text-transparent md:text-6xl"
      >
        El Conocimiento <br /> Prohibido?
      </motion.h2>

      <div className="mt-8 grid gap-3 md:grid-cols-2 max-w-3xl">
        {ITEMS.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + i * 0.15, duration: 0.6, ease: 'easeOut' }}
            className="rounded-xl border border-red/30 bg-black/50 p-4 backdrop-blur-sm text-left"
          >
            <h3 className="font-display text-base lg:text-lg font-bold text-red-soft mb-1.5">✦ {item.title}</h3>
            <p className="text-xs lg:text-sm text-gray-300 leading-relaxed">{item.text}</p>
          </motion.div>
        ))}
      </div>
    </LampContainer>
  )
}
