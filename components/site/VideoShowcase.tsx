'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { Phone } from './Phone'
import { SignupScreen, StaffScanScreen, WalletScreen } from './Screens'
import { Eyebrow, Headline, Reveal, useTicker } from './primitives'
import { cn } from '@/lib/utils'
import { VIDEOS } from '@/lib/site'

// Three phones that play screen recordings once they exist (see VIDEOS in
// lib/site.ts). Until then each shows a looping, code-drawn version of the
// same moment, so the section works today and upgrades by changing one path.

function SignupLoop() {
  const t = useTicker(2, 2200, 1)
  return <SignupScreen saved={t === 1} />
}

function WalletLoop() {
  const t = useTicker(8, 1100, 4)
  return <WalletScreen filled={Math.min(t, 6)} />
}

function StaffLoop() {
  const t = useTicker(2, 1800, 1)
  return <StaffScanScreen stamped={t === 1} />
}

const PHONES = [
  { key: 'signup', caption: 'Your customer joins', sub: '30 seconds, from the counter QR', Screen: SignupLoop },
  { key: 'wallet', caption: 'The card fills up', sub: 'Live in Apple & Google Wallet', Screen: WalletLoop },
  { key: 'scanner', caption: 'Your team scans it', sub: 'The stamp is added automatically', Screen: StaffLoop },
] as const

export default function VideoShowcase() {
  const ref = useRef<HTMLElement>(null)
  const rowRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const ySide = useTransform(scrollYProgress, [0, 1], [80, -40])
  const yMid = useTransform(scrollYProgress, [0, 1], [20, -90])

  // Desktop: three phones in a row with parallax and a slight tilt.
  // Mobile: a swipeable row, one phone at a time, no parallax or tilt; the
  // parallax offsets made stacked phones overlap their captions.
  const [desktop, setDesktop] = useState(false)
  const [active, setActive] = useState(0)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 640px)')
    const update = () => setDesktop(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  function onRowScroll() {
    const el = rowRef.current
    if (!el) return
    setActive(Math.round(el.scrollLeft / el.clientWidth))
  }

  return (
    <section ref={ref} className="overflow-hidden bg-mint py-24 sm:py-32">
      <div className="mx-auto max-w-[1180px] px-5 text-center sm:px-8">
        <Reveal>
          <Eyebrow>See it in action</Eyebrow>
        </Reveal>
        <Headline
          text="From the counter *to their wallet.*"
          className="mx-auto mt-5 max-w-[760px] text-[clamp(36px,5.4vw,64px)] font-extrabold leading-[1.02] tracking-[-0.03em] text-forest"
          accentClassName="text-[#2f6b4c]"
        />
      </div>

      <div
        ref={rowRef}
        onScroll={onRowScroll}
        className="mx-auto mt-12 flex max-w-[1000px] snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] sm:mt-16 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-8 [&::-webkit-scrollbar]:hidden"
      >
        {PHONES.map(({ key, caption, sub, Screen }, i) => {
          const video = VIDEOS[key]
          return (
            <motion.figure
              key={key}
              style={desktop ? { y: i === 1 ? yMid : ySide } : undefined}
              className="flex w-full shrink-0 snap-center flex-col items-center px-5 sm:px-0"
            >
              <div
                className="w-[min(58vw,230px)] transition-transform duration-500 hover:rotate-0 sm:w-full sm:max-w-[250px]"
                style={desktop ? { rotate: i === 0 ? '-4deg' : i === 2 ? '4deg' : '0deg' } : undefined}
              >
                <Phone videoSrc={video.src} poster={video.poster}>
                  <Screen />
                </Phone>
              </div>
              <figcaption className="mt-7 text-center">
                <div className="text-[18px] font-bold text-forest">{caption}</div>
                <div className="mt-1 text-[15px] text-muted">{sub}</div>
              </figcaption>
            </motion.figure>
          )
        })}
      </div>

      {/* Mobile: which phone is showing; tap a dot to jump to it */}
      <div className="mt-6 flex justify-center gap-2 sm:hidden">
        {PHONES.map((p, i) => (
          <button
            key={p.key}
            type="button"
            aria-label={`Show: ${p.caption}`}
            onClick={() => rowRef.current?.scrollTo({ left: i * rowRef.current.clientWidth, behavior: 'smooth' })}
            className={cn('h-2 rounded-full transition-all', i === active ? 'w-6 bg-forest' : 'w-2 bg-forest/25')}
          />
        ))}
      </div>
    </section>
  )
}
