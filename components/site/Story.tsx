'use client'

import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'motion/react'
import { Phone } from './Phone'
import { LockScreen, ScanScreen, StaffScanScreen, WalletScreen } from './Screens'
import { Eyebrow, useTicker } from './primitives'
import { STORY_STEPS } from '@/lib/site'
import { cn } from '@/lib/utils'

// Scroll-driven walkthrough: the section is several screens tall and the
// phone stays pinned (sticky) while the step changes with scroll position.

const SIDE_NOTES = [
  { icon: '📷', title: 'New customer', body: 'Emma joined from the counter QR' },
  { icon: '✓', title: 'Saved to Wallet', body: 'Café Bloom · 0 of 6 stamps' },
  { icon: '☕', title: 'Stamp added automatically', body: 'Emma de Vries · 5 of 6' },
  { icon: '🎁', title: 'Reward redeemed', body: 'Free filter coffee' },
]

// Step 3 plays the scan on a loop: viewfinder, then the "Stamp added" sheet.
function ScanStep() {
  const t = useTicker(2, 1700, 1)
  return <StaffScanScreen stamped={t === 1} />
}

function StepScreen({ step }: { step: number }) {
  switch (step) {
    case 0:
      return <ScanScreen />
    case 1:
      return <WalletScreen filled={0} />
    case 2:
      return <ScanStep />
    default:
      return <LockScreen title="Your free coffee is ready 🎉" body="6 of 6 stamps. Show your card at the counter." />
  }
}

export default function Story() {
  const ref = useRef<HTMLElement>(null)
  const [step, setStep] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  useMotionValueEvent(scrollYProgress, 'change', p => {
    setStep(Math.min(STORY_STEPS.length - 1, Math.floor(p * STORY_STEPS.length)))
  })

  const s = STORY_STEPS[step]

  return (
    <section id="how" ref={ref} className="relative bg-forest text-cream" style={{ height: `${STORY_STEPS.length * 85 + 60}vh` }}>
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(176,137,79,0.16),transparent_60%)]" />

        <div className="relative mx-auto grid w-full max-w-[1180px] items-center gap-6 px-5 pt-16 sm:px-8 lg:grid-cols-[1fr_auto_1fr] lg:gap-12 lg:pt-0">
          {/* Copy */}
          <div className="order-1 text-center lg:text-left">
            <Eyebrow dark>How it works</Eyebrow>
            <div className="relative mt-5 min-h-[150px] sm:min-h-[190px] lg:min-h-[260px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="text-[14px] font-semibold tracking-wide text-gold">{s.eyebrow}</div>
                  <h2 className="mt-2 text-[clamp(28px,4.2vw,52px)] font-extrabold leading-[1.04] tracking-[-0.03em]">{s.title}</h2>
                  <p className="mx-auto mt-4 max-w-[420px] text-[16px] leading-relaxed text-cream/70 sm:text-[18px] lg:mx-0">{s.body}</p>
                </motion.div>
              </AnimatePresence>
            </div>
            {/* Step dots + progress */}
            <div className="mt-4 hidden items-center gap-3 lg:flex">
              {STORY_STEPS.map((_, i) => (
                <span key={i} className={cn('h-2 rounded-full transition-all duration-500', i === step ? 'w-8 bg-gold' : 'w-2 bg-cream/25')} />
              ))}
            </div>
          </div>

          {/* Phone */}
          <div className="order-2 mx-auto w-[min(56vw,calc((100svh-380px)/2.1))] sm:w-[min(260px,calc((100svh-400px)/2.1))] lg:w-[min(290px,calc((100svh-80px)/2.1))]">
            <Phone>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={step}
                  className="absolute inset-0"
                  initial={{ opacity: 0, y: step === 1 ? 60 : 0, scale: step === 1 ? 1 : 1.04 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <StepScreen step={step} />
                </motion.div>
              </AnimatePresence>
            </Phone>
          </div>

          {/* Side note, like a live activity feed */}
          <div className="order-3 hidden lg:block">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 30, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                className="ml-auto w-[260px] rounded-3xl bg-cream p-5 text-forest shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gold/20 text-[18px]">{SIDE_NOTES[step].icon}</span>
                  <div>
                    <div className="text-[15px] font-bold">{SIDE_NOTES[step].title}</div>
                    <div className="text-[13px] text-muted">{SIDE_NOTES[step].body}</div>
                  </div>
                </div>
                <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-forest/10">
                  <motion.div className="h-full origin-left rounded-full bg-gold" style={{ scaleX: progress }} />
                </div>
                <div className="mt-2 text-[12px] text-muted">Your dashboard, live</div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
