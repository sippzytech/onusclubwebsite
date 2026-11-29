'use client'

import { motion } from 'motion/react'
import { cn } from '@/lib/utils'

// A thick wave that runs edge to edge and flows sideways forever.
//
// It is one continuous path, two screens wide, made of 600-unit periods and
// overshooting both ends. Sliding it by half its width moves a whole number
// of periods, so the loop restarts with no visible jump and there are no
// joins anywhere along the line.

const PATH = (() => {
  const segs = ['M-300 150 C -200 280, -100 280, 0 150']
  let up = true
  for (let x = 0; x < 2700; x += 300) {
    const y = up ? 20 : 280
    segs.push(`C ${x + 100} ${y}, ${x + 200} ${y}, ${x + 300} 150`)
    up = !up
  }
  return segs.join(' ')
})()

export function EndlessWave({
  color,
  className,
  strokeWidth = 48,
  duration = 18,
  reverse = false,
}: {
  color: string
  /** Position, height and opacity of the band, e.g. "top-1/2 h-[320px] opacity-[0.08]". */
  className?: string
  strokeWidth?: number
  duration?: number
  reverse?: boolean
}) {
  return (
    <div aria-hidden className={cn('pointer-events-none absolute inset-x-0', className)}>
      <motion.svg
        viewBox="0 0 2400 300"
        preserveAspectRatio="none"
        className="h-full w-[200%] overflow-visible"
        fill="none"
        animate={{ x: reverse ? ['-50%', '0%'] : ['0%', '-50%'] }}
        transition={{ duration, repeat: Infinity, ease: 'linear' }}
      >
        <path d={PATH} stroke={color} strokeWidth={strokeWidth} vectorEffect="non-scaling-stroke" />
      </motion.svg>
    </div>
  )
}
