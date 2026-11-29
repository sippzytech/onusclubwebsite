'use client'

import { AnimatePresence, motion } from 'motion/react'
import { Phone } from './Phone'
import { HomeScreen, WalletScreen, WalletStackScreen } from './Screens'
import { ButtonLink, Eyebrow, Headline, useTicker } from './primitives'
import { SIGNUP_URL, TEMPLATE_SHOWCASE } from '@/lib/site'

const STAMPS = 6

// The hero phone plays a short story on a loop, after Perkstar's "Customise
// everything" clip, built in code with our own passes:
//   home screen → tap Wallet → the stack of loyalty cards → tap Café Bloom →
//   pass opens → stamps fill → reward banner.
// One tick is TICK ms; each frame says which scene shows and how full the
// card is.
const TICK = 750
const STACK = ['The Barbers', 'Verve Gym', 'Gelato Bianco', 'Koffie & Co'].map(n => TEMPLATE_SHOWCASE.find(t => t.name === n)!)
const SCRIPT: { scene: 'home' | 'stack' | 'pass'; filled: number; tap?: boolean; banner?: boolean }[] = [
  { scene: 'home', filled: 0 },
  { scene: 'home', filled: 0 },
  { scene: 'home', filled: 0, tap: true },
  { scene: 'stack', filled: 0 },
  { scene: 'stack', filled: 0 },
  { scene: 'stack', filled: 0, tap: true },
  { scene: 'pass', filled: 0 },
  ...Array.from({ length: STAMPS }, (_, i) => ({ scene: 'pass' as const, filled: i + 1 })),
  { scene: 'pass', filled: STAMPS, banner: true },
  { scene: 'pass', filled: STAMPS, banner: true },
  { scene: 'pass', filled: STAMPS, banner: true },
  { scene: 'pass', filled: STAMPS, banner: true },
]

export default function Hero() {
  // Reduced motion holds a calm frame: the pass, part-filled.
  const t = useTicker(SCRIPT.length, TICK, 10)
  const frame = SCRIPT[t]
  const filled = frame.filled
  const full = filled === STAMPS

  return (
    <section className="relative overflow-hidden bg-cream pt-32 sm:pt-36">
      {/* Soft background: a warm glow and one hand-drawn loop, Tellet-style */}
      <div aria-hidden className="pointer-events-none absolute -right-40 top-10 h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle,rgba(176,137,79,0.18),transparent_65%)]" />
      <svg aria-hidden viewBox="0 0 1200 600" className="pointer-events-none absolute inset-x-0 top-24 w-full opacity-[0.07]" fill="none">
        <motion.path
          d="M-40 420 C 180 120, 360 640, 560 330 S 900 60, 1240 300"
          stroke="#14271C"
          strokeWidth="22"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>

      <div className="relative mx-auto grid max-w-[1180px] items-center gap-12 px-5 sm:px-8 lg:min-h-[calc(100svh-9rem)] lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        <div className="text-center lg:pb-24 lg:text-left">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Eyebrow>The next one’s on us</Eyebrow>
          </motion.div>
          <Headline
            as="h1"
            text="Turn first visits into *regulars.*"
            className="mt-6 text-[clamp(44px,7vw,84px)] font-extrabold leading-[0.98] tracking-[-0.035em] text-forest"
          />
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mx-auto mt-6 max-w-[520px] text-[18px] leading-relaxed text-muted lg:mx-0 sm:text-[20px]"
          >
            A digital stamp card in Apple &amp; Google Wallet. Customers add it with one scan, your staff scan it to add a
            stamp, and a lock-screen nudge brings them back. No app, no paper.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start"
          >
            <ButtonLink href={SIGNUP_URL}>Start free</ButtonLink>
            <ButtonLink href="#demo" variant="ghost">Book a 10-minute demo</ButtonLink>
          </motion.div>
          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[14px] text-muted lg:justify-start"
          >
            {['No app for your customers', 'Live in about 10 minutes', 'No card needed to start'].map(s => (
              <li key={s} className="flex items-center gap-2">
                <span className="grid h-4 w-4 place-items-center rounded-full bg-forest text-[9px] text-cream">✓</span>
                {s}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* A big phone that runs off the bottom of the hero, Tellet-style:
            the column has a fixed height and the section clips the rest. */}
        <div className="relative mx-auto h-[440px] w-full max-w-[480px] sm:h-[520px] lg:h-full lg:min-h-[560px] lg:self-stretch">
          <div className="absolute left-1/2 top-0 z-10 w-[300px] -translate-x-1/2 sm:w-[340px] lg:w-[400px]">
            <motion.div
              initial={{ opacity: 0, y: 140 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
                <Phone>
                  <AnimatePresence initial={false}>
                    <motion.div
                      key={frame.scene}
                      className="absolute inset-0"
                      // Wallet zooms open from its home-screen icon; the pass
                      // rises from the front of the stack.
                      style={{ transformOrigin: '12% 38%' }}
                      initial={frame.scene === 'stack' ? { scale: 0.18, opacity: 0 } : frame.scene === 'pass' ? { y: '18%', opacity: 0 } : { opacity: 0 }}
                      animate={{ scale: 1, y: 0, opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {frame.scene === 'home' ? (
                        <HomeScreen tapWallet={!!frame.tap} />
                      ) : frame.scene === 'stack' ? (
                        <WalletStackScreen others={STACK} tapFront={!!frame.tap} filled={0} />
                      ) : (
                        <WalletScreen filled={filled} total={STAMPS} />
                      )}
                    </motion.div>
                  </AnimatePresence>

                  {/* Reward banner dropping in over the screen */}
                  <AnimatePresence>
                    {frame.banner && (
                      <motion.div
                        initial={{ y: '-120%', opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: '-120%', opacity: 0 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                        className="absolute inset-x-[3.5%] top-[2.2%] z-40 flex gap-[3cqw] rounded-[5cqw] bg-white/95 p-[3.4cqw] text-forest shadow-[0_3cqw_8cqw_-2cqw_rgba(0,0,0,0.5)] backdrop-blur"
                      >
                        <span className="grid h-[10cqw] w-[10cqw] shrink-0 place-items-center rounded-[2.6cqw] bg-forest font-serif text-[5cqw] text-cream">B</span>
                        <span className="min-w-0 leading-snug">
                          <span className="flex justify-between text-[3.4cqw] text-muted">
                            <span className="font-semibold text-forest">Café Bloom</span>
                            <span>now</span>
                          </span>
                          <span className="block text-[3.8cqw] font-semibold">🎉 Your free coffee is ready</span>
                          <span className="block text-[3.4cqw] text-muted">Show this card at the counter.</span>
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Phone>
            </motion.div>
          </div>

          {/* Floating chip: each stamp as it lands */}
          <div className="absolute left-0 top-[34%] z-20 lg:-left-10">
            <AnimatePresence mode="wait">
              {frame.scene === 'pass' && filled > 0 && !full && (
                <motion.div
                  key={filled}
                  initial={{ opacity: 0, x: -16, scale: 0.9 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                  className="flex items-center gap-2.5 rounded-2xl bg-white px-3.5 py-2.5 shadow-[0_16px_40px_-16px_rgba(13,28,19,0.35)]"
                >
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-gold/20 text-[15px]">☕</span>
                  <span className="text-[13px] leading-tight">
                    <span className="block font-bold text-forest">+1 stamp</span>
                    <span className="text-muted">{filled} of {STAMPS}</span>
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  )
}
