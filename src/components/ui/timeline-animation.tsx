'use client'

import { motion, useInView, type Variants } from 'motion/react'
import { useMemo } from 'react'
import type { ComponentPropsWithoutRef, ElementType, ReactNode, RefObject } from 'react'

// motion.create(tag) debe llamarse una sola vez por tag: si se recrea en cada
// render, React ve un tipo de componente distinto y remonta el elemento desde
// cero (parpadeo) cada vez que el padre se vuelve a renderizar (p.ej. por un
// contador que actualiza su estado cada segundo).
const motionComponentCache = new Map<ElementType, ReturnType<typeof motion.create>>()
function getMotionComponent(tag: ElementType) {
  let Component = motionComponentCache.get(tag)
  if (!Component) {
    Component = motion.create(tag)
    motionComponentCache.set(tag, Component)
  }
  return Component
}

type TimelineContentProps<T extends ElementType> = {
  children: ReactNode
  animationNum: number
  timelineRef: RefObject<HTMLElement | HTMLDivElement | null>
  customVariants?: Variants
  className?: string
  as?: T
} & ComponentPropsWithoutRef<T>

export function TimelineContent<T extends ElementType = 'div'>({
  children,
  animationNum,
  timelineRef,
  customVariants,
  className,
  as,
  ...props
}: TimelineContentProps<T>) {
  const isInView = useInView(timelineRef as RefObject<Element>, {
    once: true,
    margin: '0px 0px -20% 0px',
  })

  const defaultVariants: Variants = {
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.3, duration: 0.5 },
    }),
    hidden: { opacity: 0, y: 20 },
  }

  const Component = useMemo(() => getMotionComponent(as ?? 'div'), [as])

  return (
    <Component
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      custom={animationNum}
      variants={customVariants ?? defaultVariants}
      className={className}
      {...props}
    >
      {children}
    </Component>
  )
}

export default TimelineContent
