'use client'

import { AnimatePresence, motion } from 'motion/react'
import { Phone } from './Phone'
import { EndlessWave } from './EndlessWave'
import { HomeScreen, WalletScreen, WalletStackScreen } from './Screens'
import { ButtonLink, Eyebrow, Headline, useTicker } from './primitives'
import { SIGNUP_URL, TEMPLATE_SHOWCASE } from '@/lib/site'

const STAMPS = 6

// The hero phone plays a short story on a loop, after Perkstar's "Customise
// everything" clip, built in code with our own passes:
//   home screen → tap Wallet → the stack of loyalty cards → tap Café Bloom →
//   pass opens → stamps fill → reward banner.
// Each frame says which scene shows, how full the card is, and how long it
// stays. Stamps linger long enough to read their banner; the reward lingers
// longest.
const STACK = ['The Barbers', 'Verve Gym', 'Gelato Bianco', 'Koffie & Co'].map(n => TEMPLATE_SHOWCASE.find(t => t.name === n)!)
const SCRIPT: { scene: 'home' | 'stack' | 'pass'; filled: number; tap?: boolean; ms: number }[] = [
  { scene: 'home', filled: 0, ms: 1400 },
  { scene: 'home', filled: 0, tap: true, ms: 700 },
  { scene: 'stack', filled: 0, ms: 1600 },
  { scene: 'stack', filled: 0, tap: true, ms: 700 },
  { scene: 'pass', filled: 0, ms: 1400 },
  ...Array.from({ length: STAMPS }, (_, i) => ({ scene: 'pass' as const, filled: i + 1, ms: 2100 })),
  { scene: 'pass', filled: STAMPS, ms: 4200 },
]
const DURATIONS = SCRIPT.map(f => f.ms)

export default function Hero() {
  // Reduced motion holds a calm frame: the pass, part-filled.
  const t = useTicker(SCRIPT.length, DURATIONS, 8)
  const frame = SCRIPT[t]
  const filled = frame.filled
  const full = filled === STAMPS

  return (
    <section className="relative overflow-hidden bg-cream pt-32 sm:pt-36">
      {/* Soft background: a warm glow and flowing waves */}
      <div aria-hidden className="pointer-events-none absolute -right-40 top-10 h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle,rgba(176,137,79,0.18),transparent_65%)]" />
      {/* Two endless waves at different heights, speeds and directions */}
      <EndlessWave color="#14271C" className="top-[34%] h-[300px] opacity-[0.06]" strokeWidth={40} duration={22} />
      <EndlessWave color="#B0894F" className="top-[58%] h-[220px] opacity-[0.12]" strokeWidth={26} duration={16} reverse />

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
                      // The incoming scene sits on top and the outgoing one
                      // disappears quickly, so two screens never show at once.
                      className="absolute inset-0 z-10"
                      // Wallet zooms open from its home-screen icon; the pass
                      // rises from the front of the stack.
                      style={{ transformOrigin: '12% 38%' }}
                      initial={frame.scene === 'stack' ? { scale: 0.18, opacity: 0 } : frame.scene === 'pass' ? { y: '18%', opacity: 0 } : { opacity: 0 }}
                      animate={{ scale: 1, y: 0, opacity: 1 }}
                      exit={{ opacity: 0, zIndex: 0, transition: { duration: 0.12 } }}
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

                  {/* Lock-screen style banner over the screen: one per stamp as
                      it lands, then the reward. Keyed by stamp count so each new
                      stamp drops a fresh banner in. */}
                  <AnimatePresence mode="wait">
                    {frame.scene === 'pass' && filled > 0 && (
                      <motion.div
                        key={full ? 'reward' : `stamp-${filled}`}
                        initial={{ y: '-120%', opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: '-120%', opacity: 0, transition: { duration: 0.35, ease: 'easeIn' } }}
                        transition={{ type: 'spring', stiffness: 150, damping: 22 }}
                        className="absolute inset-x-[3.5%] top-[2.2%] z-40 flex gap-[3cqw] rounded-[5cqw] bg-white/95 p-[3.4cqw] text-forest shadow-[0_3cqw_8cqw_-2cqw_rgba(0,0,0,0.5)] backdrop-blur"
                      >
                        <span className="grid h-[10cqw] w-[10cqw] shrink-0 place-items-center rounded-[2.6cqw] bg-forest font-serif text-[5cqw] text-cream">B</span>
                        <span className="min-w-0 leading-snug">
                          <span className="flex justify-between text-[3.4cqw] text-muted">
                            <span className="font-semibold text-forest">Café Bloom</span>
                            <span>now</span>
                          </span>
                          {full ? (
                            <>
                              <span className="block text-[3.8cqw] font-semibold">🎉 Your free coffee is ready</span>
                              <span className="block text-[3.4cqw] text-muted">Show this card at the counter.</span>
                            </>
                          ) : (
                            <>
                              <span className="block text-[3.8cqw] font-semibold">☕ Stamp added · {filled} of {STAMPS}</span>
                              <span className="block text-[3.4cqw] text-muted">
                                {STAMPS - filled} more to a free coffee.
                              </span>
                            </>
                          )}
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Phone>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  )
}
