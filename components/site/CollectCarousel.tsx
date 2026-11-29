'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { animate, AnimatePresence, motion, useMotionValue, useReducedMotion } from 'motion/react'
import { Eyebrow, Headline, Reveal } from './primitives'
import { WalletPass } from './WalletPass'
import { COLLECT_SLIDES } from '@/lib/site'
import { cn } from '@/lib/utils'

// A row of tall panels, one per kind of business. The selected panel widens
// to show its card and story; the rest collapse to slim, labelled slices.
// Move with the arrows, by dragging, or by clicking a slice.
//
// Panel widths are fixed per breakpoint, so the track offset that centres
// the active panel can be computed directly rather than measured.

const GAP = 14

function useSizes() {
  const [sizes, setSizes] = useState({ open: 540, closed: 150, height: 540 })
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const update = () =>
      setSizes(
        mq.matches
          ? { open: Math.min(window.innerWidth - 96, 360), closed: 52, height: 500 }
          : { open: 540, closed: 150, height: 540 },
      )
    update()
    mq.addEventListener('change', update)
    window.addEventListener('resize', update)
    return () => {
      mq.removeEventListener('change', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  return sizes
}

const pad = (n: number) => String(n).padStart(2, '0')

export default function CollectCarousel() {
  const n = COLLECT_SLIDES.length
  const [active, setActive] = useState(0)
  const [viewport, setViewport] = useState(0)
  const viewportRef = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const reduce = useReducedMotion()
  const { open, closed, height } = useSizes()

  useLayoutEffect(() => {
    const el = viewportRef.current
    if (!el) return
    const ro = new ResizeObserver(() => setViewport(el.clientWidth))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const targetX = useCallback(
    (i: number) => viewport / 2 - (i * (closed + GAP) + open / 2),
    [viewport, closed, open],
  )

  // Slide the track whenever the active panel or the layout changes. Also
  // called after a drag that did not change panels, to settle back.
  const settle = useCallback(
    (i: number) => {
      animate(x, targetX(i), reduce ? { duration: 0 } : { type: 'spring', stiffness: 260, damping: 34 })
    },
    [x, targetX, reduce],
  )
  useEffect(() => settle(active), [active, settle])

  const go = (i: number) => setActive(Math.max(0, Math.min(n - 1, i)))
  const slide = COLLECT_SLIDES[active]

  return (
    <section className="overflow-hidden bg-sage py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1180px] items-end gap-6 px-5 sm:px-8 lg:grid-cols-[1.3fr_0.7fr]">
        <div>
          <Reveal><Eyebrow>What people collect</Eyebrow></Reveal>
          <Headline
            text="Coffee, haircuts, *the whole high street.*"
            className="mt-5 text-[clamp(36px,5.4vw,66px)] font-extrabold leading-[1.02] tracking-[-0.03em] text-forest"
          />
        </div>
        <Reveal delay={0.1}>
          <p className="max-w-[360px] text-[17px] leading-relaxed text-muted lg:ml-auto">
            Every local favourite gets its own card, in its own colours. Drag through the businesses that run on regulars.
          </p>
        </Reveal>
      </div>

      <div
        ref={viewportRef}
        className="relative mt-14 touch-pan-y select-none"
        style={{ height }}
        onKeyDown={e => {
          if (e.key === 'ArrowRight') { e.preventDefault(); go(active + 1) }
          if (e.key === 'ArrowLeft') { e.preventDefault(); go(active - 1) }
        }}
      >
        <motion.div
          className="absolute left-0 top-0 flex cursor-grab active:cursor-grabbing"
          style={{ x, gap: GAP, height }}
          drag="x"
          dragMomentum={false}
          dragElastic={0.12}
          onDragEnd={(_, info) => {
            const step = info.offset.x < -50 ? 1 : info.offset.x > 50 ? -1 : 0
            const next = Math.max(0, Math.min(n - 1, active + step))
            if (next === active) settle(active)
            else setActive(next)
          }}
        >
          {COLLECT_SLIDES.map((s, i) => {
            const isOpen = i === active
            return (
              <motion.div
                key={s.label}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${n}: ${s.label}`}
                className="relative shrink-0 overflow-hidden rounded-[28px]"
                style={{ backgroundColor: s.tint, height }}
                initial={false}
                animate={{ width: isOpen ? open : closed }}
                transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 260, damping: 34 }}
              >
                {/* Card artwork: centred and tilted when open, a cropped strip when closed */}
                <motion.div
                  className="pointer-events-none absolute left-1/2 top-[6%] w-[min(38%,200px)] min-w-[140px]"
                  initial={false}
                  animate={isOpen ? { x: '-50%', rotate: -6, scale: 1, opacity: 1 } : { x: '-50%', rotate: 0, scale: 0.9, opacity: 0.55 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 28 }}
                >
                  <div className="@container drop-shadow-[0_30px_40px_rgba(0,0,0,0.35)]" role="img" aria-label={isOpen ? `${s.label} stamp card` : undefined} aria-hidden={!isOpen}>
                    <WalletPass
                      filled={s.filled}
                      total={s.total}
                      name={s.pill.split(' · ')[0]}
                      reward={s.reward}
                      member="Sam"
                      design={s.design}
                      strip={'strip' in s ? s.strip : undefined}
                    />
                  </div>
                </motion.div>

                {!isOpen && (
                  <button
                    type="button"
                    onClick={() => go(i)}
                    aria-label={`Show ${s.label}`}
                    className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-black/45 via-black/5 to-transparent pb-5"
                  >
                    <span className="flex items-center gap-2 whitespace-nowrap rounded-full bg-cream px-2 py-1.5 text-[13px] font-semibold text-forest shadow max-md:px-1.5">
                      <span className="grid h-6 w-6 place-items-center rounded-full bg-forest text-[10px] text-cream">{pad(i + 1)}</span>
                      <span className="pr-1.5 max-md:hidden">{s.label}</span>
                    </span>
                  </button>
                )}

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      key="copy"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0, transition: { delay: 0.18, duration: 0.4 } }}
                      exit={{ opacity: 0, transition: { duration: 0.12 } }}
                      className="absolute inset-0 flex flex-col justify-between p-5 sm:p-7"
                    >
                      <span className={cn('self-start rounded-full px-3 py-1 font-mono text-[12px]', s.light ? 'bg-forest/10 text-forest' : 'bg-cream/15 text-cream')}>
                        {pad(i + 1)} / {pad(n)}
                      </span>
                      <div className={cn('-mx-5 -mb-5 bg-gradient-to-t px-5 pb-5 pt-16 sm:-mx-7 sm:-mb-7 sm:px-7 sm:pb-7', s.light ? 'from-white/70 via-white/40 to-transparent text-forest' : 'from-black/60 via-black/30 to-transparent text-cream')}>
                        <div className="text-[13px] font-semibold uppercase tracking-[0.14em] opacity-70">{s.label}</div>
                        <h3 className="mt-1 text-[28px] font-extrabold leading-tight tracking-tight sm:text-[34px]">{s.title}</h3>
                        <p className="mt-2 max-w-[400px] text-[15px] leading-relaxed opacity-85">{s.body}</p>
                        <div className="mt-4 flex items-center justify-between gap-3 rounded-full bg-cream py-1.5 pl-1.5 pr-1.5 text-forest shadow-lg">
                          <span className="flex min-w-0 items-center gap-2">
                            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-forest text-[13px] text-gold">★</span>
                            <span className="truncate text-[14px] font-semibold">{s.pill}</span>
                          </span>
                          <span className="shrink-0 rounded-full bg-gold px-3 py-1.5 text-[12px] font-bold">{s.reward}</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </motion.div>
      </div>

      <div className="mx-auto mt-8 flex max-w-[1180px] items-center justify-between gap-6 px-5 sm:px-8">
        <div className="font-mono text-[13px] uppercase tracking-[0.12em] text-muted" aria-live="polite">
          {pad(active + 1)} / {pad(n)} · <span className="text-forest">{slide.label}</span>
        </div>
        <div className="flex items-center gap-5">
          <div className="hidden items-center gap-1.5 sm:flex" aria-hidden>
            {COLLECT_SLIDES.map((s, i) => (
              <span key={s.label} className={cn('h-[3px] rounded-full transition-all duration-500', i === active ? 'w-10 bg-forest' : 'w-6 bg-forest/15')} />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => go(active - 1)}
              disabled={active === 0}
              aria-label="Previous business"
              className="grid h-12 w-12 place-items-center rounded-2xl bg-forest text-cream transition-opacity hover:bg-[#1d3828] disabled:opacity-30"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => go(active + 1)}
              disabled={active === n - 1}
              aria-label="Next business"
              className="grid h-12 w-12 place-items-center rounded-2xl bg-forest text-cream transition-opacity hover:bg-[#1d3828] disabled:opacity-30"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
