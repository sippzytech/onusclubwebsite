'use client'

import { useId } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { cn } from '@/lib/utils'

// An Apple Wallet store card, laid out the way the real OnUsClub pass is:
// logo + name header, a strip with the stamp badges composited on it, two
// fields, then the QR. Colours and badge style mirror the product's card
// templates (OnUsClub-backend/packages/shared/src/card-templates.ts).
// Sizes are in cqw, so render inside an @container.

export type StampIcon = 'cup' | 'scissors' | 'sparkle' | 'dumbbell' | 'star' | 'droplet' | 'flower' | 'heart' | 'paw' | 'gift'
export type PassDesign = { bg: string; fg: string; filled: string; icon?: StampIcon; badge?: 'filled' | 'outline'; patternOpacity?: number }

const CAFE: PassDesign = { bg: '#14271C', fg: '#FFFFFF', filled: '#C8A24A', icon: 'cup' }

// Same glyphs as the product's renderer (packages/shared/src/card-art.ts), so
// a card on the website matches the pass a customer actually saves.
function glyphPaths(icon: StampIcon, color: string) {
  return {
    cup: (
      <>
        <path d="M5.5 7h10v6a5 5 0 0 1-10 0z" fill={color} />
        <path d="M15.5 8.5h1.25a2.75 2.75 0 0 1 0 5.5H15.5" fill="none" stroke={color} strokeWidth="1.7" />
        <rect x="3.8" y="19" width="13.4" height="1.9" rx="0.95" fill={color} />
      </>
    ),
    scissors: (
      <g fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round">
        <circle cx="7" cy="17.6" r="2.6" /><circle cx="17" cy="17.6" r="2.6" />
        <line x1="6.6" y1="5.4" x2="16.4" y2="15.4" /><line x1="17.4" y1="5.4" x2="7.6" y2="15.4" />
      </g>
    ),
    sparkle: <path d="M12 1.8 14.1 9.4 21.7 11.5 14.1 13.6 12 21.2 9.9 13.6 2.3 11.5 9.9 9.4z" fill={color} />,
    dumbbell: (
      <g fill={color}>
        <rect x="7" y="10.7" width="10" height="2.6" /><rect x="4.3" y="7.8" width="2.9" height="8.4" rx="1" />
        <rect x="16.8" y="7.8" width="2.9" height="8.4" rx="1" /><rect x="1.9" y="9.7" width="1.9" height="4.6" rx="0.95" />
        <rect x="20.2" y="9.7" width="1.9" height="4.6" rx="0.95" />
      </g>
    ),
    star: <polygon points="12,1.5 14.6,8.4 22,8.8 16.2,13.4 18.2,20.5 12,16.4 5.8,20.5 7.8,13.4 2,8.8 9.4,8.4" fill={color} />,
    droplet: <path d="M12 2.8c0 0-6.6 7.3-6.6 11.4a6.6 6.6 0 0 0 13.2 0C18.6 10.1 12 2.8 12 2.8z" fill={color} />,
    flower: (
      <g fill={color}>
        {[0, 1, 2, 3, 4].map(i => {
          const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5
          return <circle key={i} cx={12 + 5.3 * Math.cos(a)} cy={12 + 5.3 * Math.sin(a)} r="3.5" />
        })}
        <circle cx="12" cy="12" r="3.1" fill="#fff" fillOpacity="0.55" />
      </g>
    ),
    heart: (
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill={color} />
    ),
    paw: (
      <g fill={color}>
        <ellipse cx="6.9" cy="8.4" rx="2.05" ry="2.5" /><ellipse cx="10.4" cy="6.5" rx="2.2" ry="2.7" />
        <ellipse cx="13.9" cy="6.5" rx="2.2" ry="2.7" /><ellipse cx="17.4" cy="8.4" rx="2.05" ry="2.5" />
        <ellipse cx="12.1" cy="16" rx="5.4" ry="4.4" />
      </g>
    ),
    gift: (
      <>
        <circle cx="9.3" cy="5.4" r="2.3" fill="none" stroke={color} strokeWidth="1.7" />
        <circle cx="14.7" cy="5.4" r="2.3" fill="none" stroke={color} strokeWidth="1.7" />
        <rect x="2.8" y="8.2" width="18.4" height="3.8" rx="0.9" fill={color} />
        <rect x="4.4" y="12" width="15.2" height="8.6" rx="1.1" fill={color} />
      </>
    ),
  }[icon]
}

function Glyph({ icon, color }: { icon: StampIcon; color: string }) {
  return <svg viewBox="0 0 24 24" className="h-[55%] w-[55%]" aria-hidden>{glyphPaths(icon, color)}</svg>
}

// The strip background the product draws when a café has no photo: the
// stamp icon tiled at a slight angle, faint, over the brand colour
// (`pattern: "icon-tile"` in card-art.ts).
function IconTile({ icon, color, opacity }: { icon: StampIcon; color: string; opacity: number }) {
  const id = useId()
  return (
    <svg className="absolute inset-0 h-full w-full" aria-hidden>
      <defs>
        <pattern id={id} width="34" height="34" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)">
          <g transform="translate(5 5) scale(0.6)">{glyphPaths(icon, color)}</g>
          <g transform="translate(22 22) scale(0.42)">{glyphPaths(icon, color)}</g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} opacity={opacity} />
    </svg>
  )
}

// Deterministic, realistic-looking (not scannable) QR: three finder squares
// plus pseudo-random modules from a fixed seed.
const N = 25
const MODULES: [number, number][] = (() => {
  const out: [number, number][] = []
  let s = 7
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280)
  const inFinder = (x: number, y: number) =>
    (x < 8 && y < 8) || (x >= N - 8 && y < 8) || (x < 8 && y >= N - 8)
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) if (!inFinder(x, y) && rnd() > 0.52) out.push([x, y])
  return out
})()

function Qr({ className }: { className?: string }) {
  const finder = (x: number, y: number) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width="7" height="7" fill="#000" />
      <rect x={x + 1} y={y + 1} width="5" height="5" fill="#fff" />
      <rect x={x + 2} y={y + 2} width="3" height="3" fill="#000" />
    </g>
  )
  return (
    <svg viewBox={`0 0 ${N} ${N}`} className={className} shapeRendering="crispEdges" aria-hidden>
      {MODULES.map(([x, y]) => <rect key={`${x}.${y}`} x={x} y={y} width="1" height="1" fill="#000" />)}
      {finder(0, 0)}{finder(N - 7, 0)}{finder(0, N - 7)}
    </svg>
  )
}

export function WalletPass({
  filled,
  total = 6,
  name = 'Café Bloom',
  reward = 'Free filter coffee',
  member = 'Emma',
  code = 'KVA6',
  design = CAFE,
  strip,
  logo,
  className,
}: {
  filled: number
  total?: number
  name?: string
  reward?: string
  member?: string
  code?: string
  design?: PassDesign
  /** Optional strip photo (public path, ~750×300). Falls back to the pattern. */
  strip?: string
  /** Letter shown in the logo tile; defaults to the name's first letter. */
  logo?: string
  className?: string
}) {
  const perRow = total <= 5 ? total : Math.ceil(total / 2)
  const rows = Array.from({ length: Math.ceil(total / perRow) }, (_, r) =>
    Array.from({ length: Math.min(perRow, total - r * perRow) }, (_, c) => r * perRow + c),
  )
  const full = filled >= total
  return (
    <div
      className={cn('overflow-hidden rounded-[3.6cqw] shadow-[0_3cqw_10cqw_-3cqw_rgba(0,0,0,0.5)]', className)}
      style={{ backgroundColor: design.bg, color: design.fg }}
    >
      {/* Header: logo + business name */}
      <div className="flex items-center gap-[3cqw] px-[5cqw] py-[4cqw]">
        <div
          className="grid h-[9cqw] w-[9cqw] place-items-center rounded-[2cqw] font-serif text-[5cqw]"
          style={{ backgroundColor: design.fg, color: design.bg }}
        >
          {logo ?? name[0]}
        </div>
        <div className="text-[5.4cqw] font-semibold tracking-tight">{name}</div>
      </div>

      {/* Strip: a photo (when the business has one) or the tiled pattern,
          with the stamp badges composited on top, as on the real pass. */}
      <div
        className="relative flex aspect-[375/150] flex-col items-center justify-center gap-[2.4cqw] bg-cover bg-center"
        style={
          strip
            ? { backgroundImage: `linear-gradient(rgba(0,0,0,0.28), rgba(0,0,0,0.28)), url(${strip})` }
            : { backgroundColor: design.bg, boxShadow: `inset 0 0 0 100cqw ${design.fg}0d` }
        }
      >
        {!strip && <IconTile icon={design.icon ?? 'cup'} color={design.fg} opacity={design.patternOpacity ?? 0.14} />}
        {rows.map((row, r) => (
          <div key={r} className="relative flex gap-[3cqw]">
            {row.map(i => {
              const on = i < filled
              return (
                <div key={i} className="relative h-[13cqw] w-[13cqw]">
                  <div
                    className={cn('absolute inset-0 grid place-items-center rounded-full border-[0.5cqw]', strip && 'backdrop-blur-[2px]')}
                    // On a photo, an empty badge needs its own dark backing to
                    // stay readable; on the flat pattern an outline is enough.
                    style={{ borderColor: `${design.fg}55`, backgroundColor: strip ? 'rgba(0,0,0,0.45)' : undefined }}
                  >
                    <div className="grid h-full w-full place-items-center opacity-30"><Glyph icon={design.icon ?? "cup"} color={design.fg} /></div>
                  </div>
                  <AnimatePresence>
                    {on && (
                      <motion.div
                        initial={{ scale: 0.3, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.6, opacity: 0 }}
                        transition={{ type: 'spring', stiffness: 220, damping: 16 }}
                        className="absolute inset-0 grid place-items-center rounded-full"
                        style={
                          design.badge === 'outline'
                            ? { border: `0.7cqw solid ${design.filled}`, backgroundColor: `${design.filled}33` }
                            : { backgroundColor: design.filled }
                        }
                      >
                        <Glyph icon={design.icon ?? "cup"} color={design.badge === "outline" ? design.filled : design.bg} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        ))}
      </div>

      {/* Secondary fields */}
      <div className="flex justify-between px-[5cqw] pt-[4cqw]">
        <div>
          <div className="text-[2.8cqw] font-semibold uppercase tracking-wide opacity-80">{full ? 'Reward ready' : 'Full card'}</div>
          <div className="mt-[0.6cqw] text-[5.6cqw]">{reward}</div>
        </div>
        <div className="text-right">
          <div className="text-[2.8cqw] font-semibold uppercase tracking-wide opacity-80">1 stamp per visit</div>
          <div className="mt-[0.6cqw] text-[5.6cqw]">{member}</div>
        </div>
      </div>

      {/* Barcode */}
      <div className="flex justify-center px-[5cqw] pb-[5cqw] pt-[6cqw]">
        <div className="rounded-[1.6cqw] bg-white px-[2.6cqw] pb-[1cqw] pt-[2.6cqw] text-center">
          <Qr className="h-[26cqw] w-[26cqw]" />
          <div className="mt-[0.6cqw] text-[3cqw] text-black">{code}</div>
        </div>
      </div>
    </div>
  )
}
