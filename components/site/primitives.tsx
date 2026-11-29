'use client'

import { useEffect, useState, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { cn } from '@/lib/utils'

// Counts 0..length-1 on a timer, forever. Holds at `still` for visitors who
// prefer reduced motion, so looping demos become a single calm frame.
// `ms` is either one interval for every step or a list with one duration per
// step, for sequences where some beats should linger longer than others.
export function useTicker(length: number, ms: number | readonly number[], still = length - 1) {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  const wait = typeof ms === 'number' ? ms : ms[i % ms.length]
  useEffect(() => {
    if (reduce) return
    const id = setTimeout(() => setI(n => (n + 1) % length), wait)
    return () => clearTimeout(id)
  }, [i, length, wait, reduce])
  return reduce ? still : i
}

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function parseAccents(text: string) {
  let inAccent = false
  return text.split(' ').map(raw => {
    if (raw.startsWith('*')) inAccent = true
    const accent = inAccent
    if (raw.endsWith('*')) inAccent = false
    return { word: raw.replaceAll('*', ''), accent }
  })
}

// Headline that rises in word by word. Words wrapped in *asterisks* render
// in the italic serif accent, e.g. "The next one’s *on us.*"
export function Headline({
  text,
  as: Tag = 'h2',
  className,
  accentClassName = 'text-gold',
}: {
  text: string
  as?: 'h1' | 'h2' | 'h3'
  className?: string
  accentClassName?: string
}) {
  const words = parseAccents(text)
  return (
    <Tag className={className}>
      <span className="sr-only">{text.replaceAll('*', '')}</span>
      {/* The in-view trigger sits on this wrapper, not on each word: a word
          starts clipped by its overflow-hidden box, so an observer on the
          word itself would never see it enter the viewport. */}
      <motion.span aria-hidden initial="hidden" whileInView="shown" viewport={{ once: true }}>
        {words.map(({ word, accent }, i) => {
          return (
            // Each word rises out of a clipping box. The box gets extra room
            // below (and, for the italic serif, to the right) so descenders
            // like the g in "regulars" are not cut; the negative margins give
            // that room back so line spacing is unchanged.
            <span
              key={i}
              className={cn(
                'inline-block overflow-hidden pb-[0.22em] -mb-[0.14em] align-bottom',
                accent && 'pr-[0.08em] -mr-[0.08em]',
              )}
            >
              <motion.span
                className={cn('inline-block', accent && cn('font-serif font-normal italic', accentClassName))}
                variants={{ hidden: { y: '110%' }, shown: { y: 0 } }}
                transition={{ duration: 0.8, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              >
                {word}
                {i < words.length - 1 ? ' ' : ''}
              </motion.span>
            </span>
          )
        })}
      </motion.span>
    </Tag>
  )
}

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-semibold',
        dark ? 'bg-cream/10 text-mint' : 'bg-forest/[0.06] text-forest',
      )}
    >
      <span className={cn('h-1.5 w-1.5 rounded-full', dark ? 'bg-gold' : 'bg-gold')} />
      {children}
    </span>
  )
}

export function ButtonLink({
  href,
  children,
  variant = 'gold',
  className,
}: {
  href: string
  children: ReactNode
  variant?: 'gold' | 'forest' | 'ghost' | 'ghost-dark'
  className?: string
}) {
  const styles = {
    gold: 'bg-gold text-forest hover:bg-[#c09a5f]',
    forest: 'bg-forest text-cream hover:bg-[#1d3828]',
    ghost: 'border border-forest/20 text-forest hover:border-forest/50',
    'ghost-dark': 'border border-cream/25 text-cream hover:border-cream/60',
  }[variant]
  return (
    <a
      href={href}
      className={cn(
        'group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold transition-colors duration-200',
        styles,
        className,
      )}
    >
      {children}
      {(variant === 'gold' || variant === 'forest') && (
        <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
      )}
    </a>
  )
}
