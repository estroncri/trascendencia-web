'use client'

import { motion, useInView, type Variants } from 'motion/react'
import type { ComponentPropsWithoutRef, ElementType, ReactNode, RefObject } from 'react'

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

  const Component = motion.create(as ?? 'div')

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
