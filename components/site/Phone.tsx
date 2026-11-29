'use client'

import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

// A modern iPhone-style frame. Pass `videoSrc` to play a screen recording
// inside it; otherwise `children` are rendered as the screen.
//
// Width comes from the parent (`className` with a w-* utility) and every
// other dimension is derived from it in cqw, so corners, bezel and island keep
// the same proportions at any size. A percentage border-radius would stretch
// into an ellipse on a tall box, which is what made the first version look off.
export function Phone({
  children,
  videoSrc,
  poster,
  className,
  screenClassName,
}: {
  children?: ReactNode
  videoSrc?: string | null
  poster?: string
  className?: string
  screenClassName?: string
}) {
  return (
    <div className={cn('@container', className)}>
      <div
        className="relative aspect-[1/2.04] rounded-[17cqw] bg-[#070c0a] p-[3.4cqw]"
        style={{
          boxShadow:
            '0 0 0 1.5px #2c3a35, 0 0 0 2.6cqw rgba(255,255,255,0.10), 0 18cqw 32cqw -6cqw rgba(10,27,23,0.55), 0 4cqw 10cqw -2cqw rgba(10,27,23,0.35)',
        }}
      >
        {/* Side buttons */}
        <span aria-hidden className="absolute -left-[1.1cqw] top-[18%] h-[7%] w-[1.1cqw] rounded-l-[1cqw] bg-[#1d2622]" />
        <span aria-hidden className="absolute -left-[1.1cqw] top-[28%] h-[11%] w-[1.1cqw] rounded-l-[1cqw] bg-[#1d2622]" />
        <span aria-hidden className="absolute -right-[1.1cqw] top-[24%] h-[14%] w-[1.1cqw] rounded-r-[1cqw] bg-[#1d2622]" />

        <div
          className={cn(
            // @container again so screen contents size their text in cqw of
            // the screen, not the frame.
            '@container relative h-full w-full overflow-hidden rounded-[13.8cqw] bg-cream',
            screenClassName,
          )}
        >
          {videoSrc ? (
            <video
              className="h-full w-full object-cover"
              src={videoSrc}
              poster={poster}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />
          ) : (
            children
          )}
          {/* Dynamic island */}
          <div className="pointer-events-none absolute left-1/2 top-[3.6cqw] z-30 h-[9.6cqw] w-[31cqw] -translate-x-1/2 rounded-full bg-black" />
          {/* Home indicator */}
          {!videoSrc && (
            <div className="pointer-events-none absolute bottom-[2.6cqw] left-1/2 z-30 h-[1.4cqw] w-[36cqw] -translate-x-1/2 rounded-full bg-white mix-blend-difference" />
          )}
        </div>
      </div>
    </div>
  )
}

export function StatusBar({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={cn(
        'relative z-20 flex h-[17cqw] items-center justify-between px-[9cqw] pt-[1cqw] text-[4.6cqw] font-semibold tracking-tight',
        dark ? 'text-white' : 'text-ink',
      )}
    >
      <span>9:41</span>
      <span className="flex items-center gap-[1.4cqw]">
        <svg viewBox="0 0 14 9" fill="currentColor" className="h-[2.8cqw] w-auto" aria-hidden>
          <rect x="0" y="6" width="2.5" height="3" rx="0.6" />
          <rect x="3.8" y="4" width="2.5" height="5" rx="0.6" />
          <rect x="7.6" y="2" width="2.5" height="7" rx="0.6" />
          <rect x="11.4" y="0" width="2.5" height="9" rx="0.6" />
        </svg>
        <svg viewBox="0 0 16 11" fill="currentColor" className="h-[2.8cqw] w-auto" aria-hidden>
          <path d="M8 2.2c2.3 0 4.4.9 6 2.4l1.3-1.4A10.6 10.6 0 0 0 8 .3 10.6 10.6 0 0 0 .7 3.2L2 4.6a8.6 8.6 0 0 1 6-2.4Zm0 3.8c1.3 0 2.5.5 3.4 1.3l1.3-1.4A6.7 6.7 0 0 0 8 4.1a6.7 6.7 0 0 0-4.7 1.8l1.3 1.4C5.5 6.5 6.7 6 8 6Zm0 3.8 2-2.1a2.9 2.9 0 0 0-4 0l2 2.1Z" />
        </svg>
        <svg viewBox="0 0 25 12" fill="none" className="h-[3cqw] w-auto" aria-hidden>
          <rect x="0.5" y="0.5" width="21" height="11" rx="3" stroke="currentColor" opacity="0.4" />
          <rect x="2" y="2" width="16" height="8" rx="1.8" fill="currentColor" />
          <path d="M23 4v4a2 2 0 0 0 0-4Z" fill="currentColor" opacity="0.4" />
        </svg>
      </span>
    </div>
  )
}
