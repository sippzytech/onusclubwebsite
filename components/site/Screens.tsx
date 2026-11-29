'use client'

import { AnimatePresence, motion } from 'motion/react'
import { StatusBar } from './Phone'
import { WalletPass, type PassDesign } from './WalletPass'
import { cn } from '@/lib/utils'

// Code-drawn phone screens. All sizes are in cqw (percent of the phone
// screen's width, via the @container on Phone) so every screen scales with
// whatever width the phone is rendered at.

function CupIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M8 3v2M11 3v2M14 3v2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6V8Z" stroke="currentColor" strokeWidth="1.8" />
      <path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  )
}

export function WalletCard({
  filled,
  total = 6,
  name = 'Café Bloom',
  reward = 'Free filter coffee',
  className,
}: {
  filled: number
  total?: number
  name?: string
  reward?: string
  className?: string
}) {
  const unlocked = filled >= total
  return (
    <div className={cn('relative overflow-hidden rounded-[5cqw] bg-forest p-[6cqw] text-cream shadow-[0_3cqw_8cqw_-3cqw_rgba(0,0,0,0.45)]', className)}>
      <div className="flex items-start justify-between">
        <div>
          <div className="font-serif text-[8.4cqw] leading-none">{name}</div>
          <div className="mt-[1.6cqw] text-[4.1cqw] text-cream/60">Collect {total}, get 1 free</div>
        </div>
        <div className="rounded-full bg-cream/10 px-[2.6cqw] py-[1cqw] text-[3.6cqw] font-semibold tabular-nums">
          {Math.min(filled, total)}/{total}
        </div>
      </div>
      <div className="mt-[5cqw] grid grid-cols-6 gap-[2cqw]">
        {Array.from({ length: total }).map((_, i) => {
          const on = i < filled
          return (
            <div key={i} className="relative aspect-square">
              <div className="absolute inset-0 rounded-full border border-cream/15" />
              <AnimatePresence>
                {on && (
                  <motion.div
                    key="on"
                    initial={{ scale: 0.3, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.6, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                    className="absolute inset-0 flex items-center justify-center rounded-full bg-gold text-forest"
                  >
                    <CupIcon className="h-[55%] w-[55%]" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
      <div className="mt-[5cqw] flex items-end justify-between border-t border-cream/10 pt-[3.5cqw]">
        <div>
          <div className="text-[3.1cqw] font-semibold uppercase tracking-[0.14em] text-gold">
            {unlocked ? 'Reward unlocked' : 'Reward'}
          </div>
          <div className="mt-[0.8cqw] font-serif text-[5.3cqw]">{reward}</div>
        </div>
        <div className="grid h-[13cqw] w-[13cqw] place-items-center rounded-[2cqw] bg-cream p-[1.4cqw]">
          <QrGlyph className="h-full w-full text-forest" />
        </div>
      </div>
    </div>
  )
}

export function QrGlyph({ className }: { className?: string }) {
  // A fixed, decorative pattern; not a scannable code.
  const cells = '1110111 1010101 1110111 0001000 1101011 0110101 1011101'.split(' ')
  return (
    <svg viewBox="0 0 7 7" className={className} shapeRendering="crispEdges" aria-hidden>
      {cells.flatMap((row, y) =>
        row.split('').map((c, x) => (c === '1' ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="currentColor" /> : null)),
      )}
    </svg>
  )
}

export function WalletScreen({ filled, total = 6, strip = "/strips/cafe-bloom.jpg" }: { filled: number; total?: number; strip?: string }) {
  return (
    // Apple Wallet's opened-pass view: black backdrop, close and more buttons,
    // the pass with a soft glow in its own colour.
    <div className="relative flex h-full flex-col bg-black">
      <StatusBar dark />
      <div className="flex items-center justify-between px-[5%]">
        {['✕', '•••'].map(g => (
          <div key={g} className="grid h-[11cqw] w-[11cqw] place-items-center rounded-full bg-white/15 text-[4.4cqw] font-semibold text-white">{g}</div>
        ))}
      </div>
      <div className="relative mt-[6cqw] px-[5%]">
        <div aria-hidden className="absolute inset-x-[10%] inset-y-[8%] rounded-full bg-[#2f6b4c] opacity-60 blur-[10cqw]" />
        <WalletPass filled={filled} total={total} strip={strip} logo="B" className="relative" />
      </div>
    </div>
  )
}

export function ScanScreen() {
  return (
    <div className="relative flex h-full flex-col bg-[#1a1d1b] text-white">
      <StatusBar dark />
      <div className="mt-[4cqw] text-center text-[4.8cqw] font-semibold text-white/80">Scan to join</div>
      <div className="relative mx-auto mt-[12cqw] aspect-square w-[70%]">
        <div className="absolute inset-[14%] rounded-[3cqw] bg-cream p-[5%]">
          <QrGlyph className="h-full w-full text-forest" />
        </div>
        {(['left-0 top-0 border-l-[1.2cqw] border-t-[1.2cqw] rounded-tl-[4cqw]', 'right-0 top-0 border-r-[1.2cqw] border-t-[1.2cqw] rounded-tr-[4cqw]', 'bottom-0 left-0 border-b-[1.2cqw] border-l-[1.2cqw] rounded-bl-[4cqw]', 'bottom-0 right-0 border-b-[1.2cqw] border-r-[1.2cqw] rounded-br-[4cqw]'] as const).map(c => (
          <div key={c} className={cn('absolute h-[18%] w-[18%] border-gold', c)} />
        ))}
        <motion.div
          className="absolute inset-x-[6%] h-[0.8cqw] rounded-full bg-gold shadow-[0_0_4cqw_rgba(176,137,79,0.9)]"
          animate={{ top: ['10%', '88%', '10%'] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
      <div className="mx-auto mt-[10cqw] rounded-full bg-white/10 px-[5cqw] py-[2cqw] text-[4.3cqw] backdrop-blur">
        onusclub.com/m/cafe-bloom
      </div>
    </div>
  )
}

export function SignupScreen({ saved }: { saved: boolean }) {
  return (
    <div className="flex h-full flex-col bg-cream">
      <StatusBar />
      <div className="px-[8%] pt-[8cqw] text-center">
        <div className="mx-auto grid h-[14cqw] w-[14cqw] place-items-center rounded-full bg-forest font-serif text-[7.2cqw] text-cream">B</div>
        <div className="mt-[3cqw] font-serif text-[7.7cqw] leading-tight text-ink">Join Café Bloom</div>
        <div className="mt-[1.5cqw] text-[4.1cqw] text-muted">Collect 6 stamps, the next one’s on us.</div>
      </div>
      <div className="mt-[6cqw] space-y-[3cqw] px-[8%]">
        {['Emma de Vries', 'emma@example.nl'].map(v => (
          <div key={v} className="rounded-[2.6cqw] border border-ink/10 bg-white px-[4cqw] py-[3cqw] text-[4.3cqw] text-ink">{v}</div>
        ))}
        <div className="grid grid-cols-3 gap-[2cqw]">
          {['14', 'March', '1994'].map(v => (
            <div key={v} className="rounded-[2.6cqw] border border-ink/10 bg-white px-[3cqw] py-[3cqw] text-[4.1cqw] text-ink">{v}</div>
          ))}
        </div>
      </div>
      <div className="mt-auto px-[8%] pb-[12cqw]">
        <motion.div
          animate={saved ? { scale: [1, 0.94, 1] } : {}}
          transition={{ duration: 0.35 }}
          className="flex items-center justify-center gap-[2cqw] rounded-[3cqw] bg-black py-[3.6cqw] text-[4.6cqw] font-semibold text-white"
        >
          {saved ? '✓ Added to Wallet' : 'Add to Apple Wallet'}
        </motion.div>
      </div>
    </div>
  )
}

// The staff side of stamping: the scanner pointed at the QR on a customer's
// wallet card. There is no button to press; reading the code adds the stamp.
export function StaffScanScreen({ stamped, count = 4 }: { stamped: boolean; count?: number }) {
  return (
    <div className="relative flex h-full flex-col bg-[#1a1d1b] text-white">
      <StatusBar dark />
      <div className="flex items-center justify-between px-[7%] pt-[4cqw]">
        <div>
          <div className="text-[3.6cqw] font-semibold uppercase tracking-[0.14em] text-white/50">Café Bloom</div>
          <div className="text-[6.5cqw] font-bold">Scanner</div>
        </div>
        <div className="flex items-center gap-[1.5cqw] rounded-full bg-white/10 px-[3cqw] py-[1.2cqw] text-[3.6cqw]">
          <span className="h-[1.6cqw] w-[1.6cqw] rounded-full bg-[#5fd38d]" /> Live
        </div>
      </div>

      {/* Viewfinder with the customer's wallet card held up to it */}
      <div className="relative mx-auto mt-[8cqw] aspect-square w-[78%]">
        <motion.div
          className="absolute inset-[10%] rotate-[-4deg] rounded-[4cqw] bg-forest p-[5cqw]"
          animate={stamped ? { scale: [1, 0.97, 1] } : { scale: 1 }}
          transition={{ duration: 0.35 }}
        >
          <div className="flex items-center justify-between">
            <span className="font-serif text-[5.5cqw] text-cream">Café Bloom</span>
            <span className="text-[3.4cqw] tabular-nums text-cream/60">{count + (stamped ? 1 : 0)}/6</span>
          </div>
          <div className="mx-auto mt-[3cqw] aspect-square w-[62%] rounded-[2cqw] bg-cream p-[6%]">
            <QrGlyph className="h-full w-full text-forest" />
          </div>
        </motion.div>
        {(['left-0 top-0 border-l-[1.2cqw] border-t-[1.2cqw] rounded-tl-[4cqw]', 'right-0 top-0 border-r-[1.2cqw] border-t-[1.2cqw] rounded-tr-[4cqw]', 'bottom-0 left-0 border-b-[1.2cqw] border-l-[1.2cqw] rounded-bl-[4cqw]', 'bottom-0 right-0 border-b-[1.2cqw] border-r-[1.2cqw] rounded-br-[4cqw]'] as const).map(c => (
          <div key={c} className={cn('absolute h-[18%] w-[18%] transition-colors duration-300', stamped ? 'border-[#5fd38d]' : 'border-gold', c)} />
        ))}
        {!stamped && (
          <motion.div
            className="absolute inset-x-[6%] h-[0.8cqw] rounded-full bg-gold shadow-[0_0_4cqw_rgba(176,137,79,0.9)]"
            animate={{ top: ['10%', '88%', '10%'] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}
      </div>

      <div className="mt-[6cqw] text-center text-[4.3cqw] text-white/60">
        {stamped ? 'Card read' : 'Point at the QR on their wallet card'}
      </div>

      {/* Result sheet: slides up the moment the code is read */}
      <AnimatePresence>
        {stamped && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="absolute inset-x-0 bottom-0 rounded-t-[6cqw] bg-cream px-[7%] pb-[10cqw] pt-[5cqw] text-forest"
          >
            <div className="mx-auto h-[1cqw] w-[12cqw] rounded-full bg-forest/15" />
            <div className="mt-[4cqw] flex items-center gap-[3cqw]">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 15, delay: 0.1 }}
                className="grid h-[11cqw] w-[11cqw] shrink-0 place-items-center rounded-full bg-[#2f6b4c] text-[6cqw] text-white"
              >
                ✓
              </motion.div>
              <div>
                <div className="text-[5.3cqw] font-bold">Stamp added</div>
                <div className="text-[4.1cqw] text-muted">Emma de Vries · {count + 1} of 6</div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function LockScreen({ title, body }: { title: string; body: string }) {
  return (
    <div className="relative flex h-full flex-col bg-[radial-gradient(120%_80%_at_30%_10%,#2d5a43_0%,#14271C_55%,#0b150f_100%)] text-white">
      <StatusBar dark />
      <div className="mt-[8cqw] text-center">
        <div className="text-[4.8cqw] font-medium text-white/70">Tuesday 14 March</div>
        <div className="text-[22cqw] font-semibold leading-none tracking-tight">9:41</div>
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={title}
          initial={{ y: -20, opacity: 0, scale: 0.96 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: -10, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          className="mx-[5%] mt-[10cqw] flex gap-[3cqw] rounded-[5cqw] bg-white/15 p-[4cqw] backdrop-blur-md"
        >
          <div className="grid h-[10cqw] w-[10cqw] shrink-0 place-items-center rounded-[2.4cqw] bg-forest font-serif text-[6cqw] text-cream ring-1 ring-white/20">B</div>
          <div className="min-w-0">
            <div className="flex justify-between text-[4.1cqw]">
              <span className="font-semibold">Café Bloom</span>
              <span className="text-white/60">now</span>
            </div>
            <div className="text-[4.1cqw] font-semibold">{title}</div>
            <div className="text-[4.1cqw] leading-snug text-white/85">{body}</div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

// An iOS home screen for the hero sequence. `tapWallet` shows the press
// ripple on the Wallet icon just before the app opens.
const APPS: { label: string; bg: string; glyph: string }[] = [
  { label: 'Messages', bg: 'linear-gradient(#5df27a,#1fc24a)', glyph: '💬' },
  { label: 'Calendar', bg: '#ffffff', glyph: '14' },
  { label: 'Photos', bg: '#ffffff', glyph: '🌼' },
  { label: 'Camera', bg: 'linear-gradient(#d9d9de,#9a9aa2)', glyph: '📷' },
  { label: 'Maps', bg: 'linear-gradient(#bfe6a9,#74c1f2)', glyph: '📍' },
  { label: 'Weather', bg: 'linear-gradient(#4aa8ff,#1d6fe0)', glyph: '⛅' },
  { label: 'Clock', bg: '#111111', glyph: '🕘' },
  { label: 'Notes', bg: 'linear-gradient(#fff7c2,#ffd84d)', glyph: '📝' },
]

export function HomeScreen({ tapWallet }: { tapWallet: boolean }) {
  return (
    <div className="relative flex h-full flex-col bg-[radial-gradient(130%_90%_at_20%_0%,#3d7a5a_0%,#1c3b2b_45%,#0c1a12_100%)] text-white">
      <StatusBar dark />
      <div className="grid grid-cols-4 gap-x-[5cqw] gap-y-[5cqw] px-[7cqw] pt-[4cqw]">
        {APPS.map(a => (
          <div key={a.label} className="flex flex-col items-center gap-[1.4cqw]">
            <div
              className={cn('grid aspect-square w-full place-items-center rounded-[4.4cqw] text-[7cqw] shadow-[0_1cqw_2cqw_rgba(0,0,0,0.25)]', a.label === 'Calendar' && 'font-semibold text-[#e5383b]')}
              style={{ background: a.bg }}
            >
              {a.glyph}
            </div>
            <span className="text-[2.9cqw] text-white/90">{a.label}</span>
          </div>
        ))}
        {/* Wallet: black tile with stacked cards, the one that gets tapped */}
        <div className="flex flex-col items-center gap-[1.4cqw]">
          <motion.div
            animate={tapWallet ? { scale: [1, 0.86, 1] } : { scale: 1 }}
            transition={{ duration: 0.35 }}
            className="relative grid aspect-square w-full place-items-center overflow-hidden rounded-[4.4cqw] bg-black shadow-[0_1cqw_2cqw_rgba(0,0,0,0.25)]"
          >
            <div className="absolute left-[16%] top-[22%] h-[18%] w-[68%] rounded-[1cqw] bg-[#3a86ff]" />
            <div className="absolute left-[16%] top-[34%] h-[18%] w-[68%] rounded-[1cqw] bg-[#ffbe0b]" />
            <div className="absolute left-[16%] top-[46%] h-[18%] w-[68%] rounded-[1cqw] bg-[#2f6b4c]" />
            <div className="absolute left-[16%] top-[58%] h-[24%] w-[68%] rounded-[1cqw] bg-[#ef476f]" />
            {tapWallet && (
              <motion.span
                className="absolute inset-0 rounded-[4.4cqw] bg-white"
                initial={{ opacity: 0.5 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              />
            )}
          </motion.div>
          <span className="text-[2.9cqw] text-white/90">Wallet</span>
        </div>
      </div>
      {/* Dock */}
      <div className="mx-[4cqw] mt-auto mb-[6cqw] grid grid-cols-4 gap-[5cqw] rounded-[7cqw] bg-white/15 p-[3.4cqw] backdrop-blur-md">
        {['📞', '🧭', '✉️', '🎵'].map(g => (
          <div key={g} className="grid aspect-square place-items-center rounded-[4.4cqw] bg-white/90 text-[7cqw]">{g}</div>
        ))}
      </div>
    </div>
  )
}

// Wallet's stack view: several loyalty passes, only their tops showing, with
// Café Bloom at the front. `tapFront` presses the front card before it opens.
export function WalletStackScreen({ others, tapFront, filled }: {
  others: { name: string; design: PassDesign; total: number; filled: number; strip?: string }[]
  tapFront: boolean
  filled: number
}) {
  return (
    <div className="flex h-full flex-col bg-black">
      <StatusBar dark />
      <div className="flex items-center justify-between px-[7%] text-white">
        <div className="text-[9.6cqw] font-bold tracking-tight">Wallet</div>
        <div className="grid h-[8.4cqw] w-[8.4cqw] place-items-center rounded-full bg-white/15 text-[6cqw]">+</div>
      </div>
      <div className="mt-[4cqw] px-[4%]">
        {others.map((p, i) => (
          <motion.div
            key={p.name}
            // Only the header band of each card peeks out of the stack.
            className="h-[15cqw] overflow-hidden rounded-t-[3.6cqw]"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.06 * i, type: 'spring', stiffness: 260, damping: 26 }}
          >
            <WalletPass filled={p.filled} total={p.total} name={p.name} design={p.design} strip={p.strip} />
          </motion.div>
        ))}
        <motion.div
          initial={{ y: 60, opacity: 0 }}
          animate={tapFront ? { y: 0, opacity: 1, scale: [1, 0.97, 1] } : { y: 0, opacity: 1 }}
          // The press is a three-step keyframe, which springs cannot do (Motion
          // throws and stops every animation on the page), so it uses a tween.
          transition={tapFront ? { duration: 0.35 } : { delay: 0.06 * others.length, type: 'spring', stiffness: 260, damping: 26 }}
        >
          <WalletPass filled={filled} total={6} strip="/strips/cafe-bloom.jpg" logo="B" />
        </motion.div>
      </div>
    </div>
  )
}
