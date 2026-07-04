'use client'

import { motion, type Transition } from 'motion/react'
import { cn } from '@/lib/utils'

interface VerticalCutRevealProps {
  children: string
  splitBy?: 'words' | 'characters'
  staggerDuration?: number
  staggerFrom?: 'first' | 'last' | 'center'
  reverse?: boolean
  transition?: Transition
  containerClassName?: string
  wordLevelClassName?: string
}

export function VerticalCutReveal({
  children,
  splitBy = 'words',
  staggerDuration = 0.1,
  staggerFrom = 'first',
  reverse = false,
  transition = { type: 'spring', stiffness: 250, damping: 40 },
  containerClassName,
  wordLevelClassName,
}: VerticalCutRevealProps) {
  const parts = splitBy === 'words' ? children.split(' ') : children.split('')

  const delayFor = (index: number) => {
    const n = parts.length
    let order: number
    switch (staggerFrom) {
      case 'last':
        order = n - 1 - index
        break
      case 'center':
        order = Math.abs(index - Math.floor(n / 2))
        break
      default:
        order = index
    }
    if (reverse) order = n - 1 - order
    return order * staggerDuration
  }

  return (
    <span className={cn('flex flex-wrap gap-x-[0.3em]', containerClassName)}>
      {parts.map((part, i) => (
        <span key={i} className={cn('inline-block overflow-hidden', wordLevelClassName)}>
          <motion.span
            className="inline-block"
            initial={{ y: '110%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ ...transition, delay: ((transition.delay as number) ?? 0) + delayFor(i) }}
          >
            {part === ' ' ? ' ' : part}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

export default VerticalCutReveal
