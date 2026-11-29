'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { Phone } from './Phone'
import { SignupScreen, StaffScanScreen, WalletScreen } from './Screens'
import { Eyebrow, Headline, Reveal, useTicker } from './primitives'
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
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const ySide = useTransform(scrollYProgress, [0, 1], [80, -40])
  const yMid = useTransform(scrollYProgress, [0, 1], [20, -90])

  return (
    <section ref={ref} className="overflow-hidden bg-mint py-24 sm:py-32">
      <div className="mx-auto max-w-[1180px] px-5 text-center sm:px-8">
        <Reveal>
          <Eyebrow>See it in action</Eyebrow>
        </Reveal>
        <Headline
          text="Three moments. *That’s it.*"
          className="mx-auto mt-5 max-w-[760px] text-[clamp(36px,5.4vw,64px)] font-extrabold leading-[1.02] tracking-[-0.03em] text-forest"
          accentClassName="text-[#2f6b4c]"
        />
      </div>

      <div className="mx-auto mt-16 grid max-w-[1000px] grid-cols-1 items-start gap-14 px-5 sm:grid-cols-3 sm:gap-6 sm:px-8">
        {PHONES.map(({ key, caption, sub, Screen }, i) => {
          const video = VIDEOS[key]
          return (
            <motion.figure key={key} style={{ y: i === 1 ? yMid : ySide }} className="flex flex-col items-center">
              <div
                className="w-[min(52vw,220px)] transition-transform duration-500 hover:rotate-0 sm:w-full sm:max-w-[250px]"
                style={{ rotate: i === 0 ? '-4deg' : i === 2 ? '4deg' : '0deg' }}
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
    </section>
  )
}
