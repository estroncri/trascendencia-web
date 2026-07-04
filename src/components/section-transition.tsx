import { motion, useScroll, useSpring } from 'framer-motion'
import type { ReactNode } from 'react'

/** Envuelve cada sección: entra con fade + deslizamiento y una leve escala al hacer scroll. */
export function SectionTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 80, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

/** Barra de progreso de lectura fija arriba. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-[100] h-1 origin-left bg-gradient-to-r from-red-deep via-red to-red-soft shadow-[0_0_12px_rgba(224,30,30,.6)]"
    />
  )
}
