'use client'

import { AnimatePresence, motion } from 'motion/react'
import { QrGlyph } from './Screens'
import { WalletPass } from './WalletPass'
import { Eyebrow, Headline, Reveal, useTicker } from './primitives'
import { FEATURES } from '@/lib/site'
import { cn } from '@/lib/utils'

const f = Object.fromEntries(FEATURES.map(x => [x.key, x])) as Record<string, (typeof FEATURES)[number]>

function Tile({ className, children, title, body, dark = false, delay = 0 }: {
  className?: string
  children?: React.ReactNode
  title: string
  body: string
  dark?: boolean
  delay?: number
}) {
  return (
    <Reveal delay={delay} className={cn('h-full', className)}>
      <div className={cn('flex h-full flex-col overflow-hidden rounded-[28px] p-7 sm:p-8', dark ? 'bg-forest text-cream' : 'bg-white text-forest')}>
        <div className="relative flex min-h-[180px] flex-1 items-center justify-center">{children}</div>
        <h3 className="mt-6 text-[21px] font-bold tracking-tight">{title}</h3>
        <p className={cn('mt-2 text-[15px] leading-relaxed', dark ? 'text-cream/70' : 'text-muted')}>{body}</p>
      </div>
    </Reveal>
  )
}

function WalletVisual() {
  const t = useTicker(9, 1000, 4)
  return (
    <div className="@container w-full max-w-[340px] -rotate-2">
      <WalletPass filled={Math.min(t, 6)} />
    </div>
  )
}

const MESSAGES = [
  { t: 'Happy birthday, Emma! 🎂', b: 'Your next coffee is on us this week.' },
  { t: 'We miss you ☕', b: 'It’s been a while. Two stamps to go!' },
  { t: 'New: autumn spiced latte 🍂', b: 'Try it this weekend at Café Bloom.' },
]

function MessagesVisual() {
  const t = useTicker(MESSAGES.length, 2400, 0)
  return (
    <div className="relative h-[170px] w-full max-w-[300px]">
      <AnimatePresence initial={false}>
        {[0, 1].map(offset => {
          const idx = (t + offset) % MESSAGES.length
          const m = MESSAGES[idx]
          return (
            <motion.div
              key={`${idx}-${t}`}
              initial={{ opacity: 0, y: -30, scale: 0.95 }}
              animate={{ opacity: offset === 0 ? 1 : 0.55, y: offset * 74 + 6, scale: offset === 0 ? 1 : 0.94 }}
              exit={{ opacity: 0, y: 150 }}
              transition={{ type: 'spring', stiffness: 200, damping: 24 }}
              className="absolute inset-x-0 rounded-2xl bg-cream/95 p-3.5 text-forest shadow-lg"
            >
              <div className="flex justify-between text-[11px] text-muted"><span className="font-semibold text-forest">Café Bloom</span><span>now</span></div>
              <div className="mt-0.5 text-[14px] font-semibold">{m.t}</div>
              <div className="text-[13px] text-muted">{m.b}</div>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}

function ScanVisual() {
  return (
    <div className="relative h-[150px] w-[150px] rounded-3xl bg-sage p-6">
      <QrGlyph className="h-full w-full text-forest" />
      <motion.div
        className="absolute inset-x-3 h-[3px] rounded-full bg-gold shadow-[0_0_14px_rgba(176,137,79,0.9)]"
        animate={{ top: ['12%', '86%', '12%'] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}

function FairVisual() {
  const t = useTicker(2, 1800, 1)
  return (
    <div className="w-full max-w-[240px] space-y-2.5">
      <div className="flex items-center justify-between rounded-2xl bg-sage px-4 py-3 text-[14px] font-semibold">
        <span>Stamp · 09:12</span><span className="text-[#2f6b4c]">✓ Added</span>
      </div>
      <AnimatePresence>
        {t === 1 && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-center justify-between rounded-2xl bg-gold/15 px-4 py-3 text-[14px] font-semibold"
          >
            <span>Stamp · 09:14</span><span className="text-[#8a6430]">Already today</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function PointsVisual() {
  const t = useTicker(2, 2000, 0)
  return (
    <div className="relative grid h-[120px] w-[200px] place-items-center">
      <AnimatePresence mode="wait">
        <motion.div
          key={t}
          initial={{ rotateX: 90, opacity: 0 }}
          animate={{ rotateX: 0, opacity: 1 }}
          exit={{ rotateX: -90, opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="text-center"
        >
          <div className="text-[44px] font-extrabold tracking-tight text-cream">{t === 0 ? '4 / 6' : '120 pts'}</div>
          <div className="text-[13px] text-cream/60">{t === 0 ? 'stamps to a free coffee' : '1 point per €1 spent'}</div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

// A street map that slowly pans while a customer walks towards the shop. As
// they enter the geofence the ring pulses and the lock-screen nudge slides in.
// Everything runs on one shared loop length so the beats stay in sync.
const MAP_LOOP = 7

function NearbyVisual() {
  const loop = { duration: MAP_LOOP, repeat: Infinity, ease: 'easeInOut' as const }
  return (
    <div className="relative h-[230px] w-full overflow-hidden rounded-2xl bg-[#1b3325]">
      {/* Map layer, larger than the frame so it can pan */}
      <motion.svg
        viewBox="0 0 800 400"
        className="absolute -left-[10%] -top-[20%] h-[150%] w-[130%]"
        animate={{ x: [0, -40, 0], y: [0, -18, 0] }}
        transition={{ duration: MAP_LOOP * 2, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden
      >
        {/* Blocks */}
        {[
          [20, 20, 160, 110], [210, 20, 190, 110], [430, 20, 150, 110], [610, 20, 170, 110],
          [20, 170, 160, 90], [210, 170, 190, 90], [430, 170, 150, 90], [610, 170, 170, 90],
          [20, 300, 160, 90], [210, 300, 190, 90], [430, 300, 150, 90], [610, 300, 170, 90],
        ].map(([x, y, w, h], i) => (
          <rect key={i} x={x} y={y} width={w} height={h} rx="10" fill={i === 5 ? '#2c5a40' : '#22402f'} />
        ))}
        {/* Park */}
        <rect x="430" y="300" width="150" height="90" rx="10" fill="#2f5e3c" />
        {/* Canal */}
        <path d="M0 150 C 200 140, 400 160, 800 148" stroke="#2a4f6a" strokeWidth="12" fill="none" opacity="0.7" />
        {/* Street labels as faint lines */}
        {[40, 230, 450, 630].map(x => <rect key={x} x={x} y="62" width="70" height="5" rx="2.5" fill="#ffffff" opacity="0.08" />)}
      </motion.svg>

      {/* The shop and its geofence, fixed in the middle of the frame */}
      <div className="absolute left-[56%] top-[42%]">
        {[0, 1].map(i => (
          <motion.span
            key={i}
            className="absolute -left-14 -top-14 h-28 w-28 rounded-full border border-gold/70 bg-gold/5"
            animate={{ scale: [0.5, 1.6], opacity: [0.7, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, delay: i * 1.1, ease: 'easeOut' }}
          />
        ))}
        <span className="absolute -left-5 -top-5 grid h-10 w-10 place-items-center rounded-full bg-gold text-[16px] shadow-lg ring-4 ring-gold/25">☕</span>
      </div>

      {/* The customer walking up the street */}
      <motion.div
        className="absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#5fb6ff] ring-4 ring-[#5fb6ff]/30"
        animate={{ left: ['6%', '30%', '46%', '50%', '50%', '6%'], top: ['80%', '72%', '58%', '52%', '52%', '80%'] }}
        transition={{ ...loop, times: [0, 0.3, 0.5, 0.58, 0.95, 1] }}
      />

      {/* Lock-screen nudge, shown while they are inside the geofence */}
      <motion.div
        className="absolute inset-x-3 top-3 rounded-2xl bg-cream/95 p-3 text-forest shadow-lg sm:left-auto sm:w-[270px]"
        animate={{ opacity: [0, 0, 1, 1, 0], y: [-14, -14, 0, 0, -14] }}
        transition={{ ...loop, times: [0, 0.5, 0.58, 0.9, 0.97] }}
      >
        <div className="flex justify-between text-[11px] text-muted"><span className="font-semibold text-forest">Café Bloom</span><span>nearby</span></div>
        <div className="text-[13px] font-semibold">You’re around the corner ☕ 2 stamps to go</div>
      </motion.div>
    </div>
  )
}

function TeamVisual() {
  const people = ['S', 'D', 'L', 'M']
  return (
    <div className="flex -space-x-3">
      {people.map((p, i) => (
        <motion.div
          key={p}
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 * i }}
          className={cn('grid h-16 w-16 place-items-center rounded-full border-4 border-white text-[20px] font-bold', ['bg-gold text-forest', 'bg-forest text-cream', 'bg-mint text-forest', 'bg-sage text-forest'][i])}
        >
          {p}
        </motion.div>
      ))}
    </div>
  )
}

export default function Features() {
  return (
    <section id="features" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="max-w-[720px]">
          <Reveal><Eyebrow>Features</Eyebrow></Reveal>
          <Headline
            text="Everything a loyalty card should do. *Nothing it shouldn’t.*"
            className="mt-5 text-[clamp(34px,5vw,60px)] font-extrabold leading-[1.04] tracking-[-0.03em] text-forest"
          />
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-6">
          <Tile className="lg:col-span-4" title={f.wallet.title} body={f.wallet.body}><WalletVisual /></Tile>
          <Tile className="lg:col-span-2" dark title={f.messages.title} body={f.messages.body} delay={0.05}><MessagesVisual /></Tile>
          <Tile className="lg:col-span-2" title={f.scan.title} body={f.scan.body}><ScanVisual /></Tile>
          <Tile className="lg:col-span-2" title={f.fair.title} body={f.fair.body} delay={0.05}><FairVisual /></Tile>
          <Tile className="lg:col-span-2" dark title={f.points.title} body={f.points.body} delay={0.1}><PointsVisual /></Tile>
          <Tile className="lg:col-span-2" title={f.team.title} body={f.team.body}><TeamVisual /></Tile>
          <Tile className="lg:col-span-4" dark title={f.nearby.title} body={f.nearby.body} delay={0.05}><NearbyVisual /></Tile>
        </div>
      </div>
    </section>
  )
}
