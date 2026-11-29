'use client'

import { AnimatePresence, motion } from 'motion/react'
import { QrGlyph } from './Screens'
import { WalletPass } from './WalletPass'
import NearbyMap from './NearbyMap'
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
      <WalletPass filled={Math.min(t, 6)} strip="/strips/cafe-bloom.jpg" logo="B" />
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
          <Tile className="lg:col-span-4" dark title={f.nearby.title} body={f.nearby.body} delay={0.05}><NearbyMap /></Tile>
        </div>
      </div>
    </section>
  )
}
