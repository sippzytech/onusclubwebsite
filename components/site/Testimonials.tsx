'use client'

import { useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'motion/react'
import { Headline, Reveal } from './primitives'
import { TESTIMONIALS } from '@/lib/site'

// Tellet-style quote carousel: one large speech-bubble card at a time on a
// dark green panel, name and photo underneath, arrows to move.
//
// Renders only real quotes from TESTIMONIALS. With none, production shows
// nothing; development shows a clearly labelled sample so the layout can be
// reviewed without anything invented ever shipping.

// Mock quotes for reviewing the layout in development. Invented, so they
// must never ship: the component returns null in production while
// TESTIMONIALS is empty, and every mock card carries a preview label.
const SAMPLE = [
  {
    quote: 'Our regulars stopped asking for paper cards in the first week. They just hold up their phone and the stamp is there before I’ve finished the coffee.',
    name: 'Mock: café owner',
    business: 'Sample café, Utrecht',
  },
  {
    quote: 'Setup took one evening. The birthday message alone brought back customers we hadn’t seen in months.',
    name: 'Mock: barber',
    business: 'Sample barbershop, Amsterdam',
  },
  {
    quote: 'My staff love that there’s nothing to remember. Scan, done, next customer.',
    name: 'Mock: bakery manager',
    business: 'Sample bakery, Rotterdam',
  },
]

export default function Testimonials() {
  const isSample = TESTIMONIALS.length === 0
  const items = isSample ? SAMPLE : TESTIMONIALS
  const [i, setI] = useState(0)
  const [dir, setDir] = useState(1)

  if (isSample && process.env.NODE_ENV === 'production') return null

  const go = (d: number) => {
    setDir(d)
    setI(n => (n + d + items.length) % items.length)
  }
  const t = items[i]
  const photo = 'photo' in t ? (t.photo as string | undefined) : undefined

  return (
    <section className="relative overflow-hidden bg-forest py-24 text-cream sm:py-32">
      {/* Hand-drawn squiggle behind the card, as on Tellet */}
      <motion.svg
        aria-hidden
        viewBox="0 0 1200 500"
        className="pointer-events-none absolute inset-x-0 top-24 mx-auto w-full max-w-[1200px] opacity-[0.08]"
        fill="none"
        // Gentle drift after the line has drawn itself in.
        animate={{ y: [0, -14, 0], x: [0, 10, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      >
        <motion.path
          d="M120 420 C 220 40, 320 40, 360 300 S 520 520, 600 220 S 760 -40, 860 260 S 1020 480, 1100 120"
          stroke="#F4F1E9"
          strokeWidth="60"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, margin: '0px 0px -20% 0px' }}
          transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.svg>

      <div className="relative mx-auto max-w-[1000px] px-5 sm:px-8">
        <div className="text-center">
          <Reveal>
            <p className="text-[18px] font-semibold text-mint">Don’t just take our word for it.</p>
          </Reveal>
          <Headline
            text="Here’s what our *customers say.*"
            className="mt-2 text-[clamp(34px,5vw,58px)] font-extrabold leading-[1.04] tracking-[-0.03em]"
          />
        </div>

        <div className="relative mt-14 flex items-center gap-3 sm:gap-6">
          {items.length > 1 && (
            <button type="button" onClick={() => go(-1)} aria-label="Previous quote" className="hidden h-11 w-11 shrink-0 place-items-center rounded-full bg-black/25 text-cream transition-colors hover:bg-black/40 sm:grid">
              ←
            </button>
          )}

          <div className="relative min-h-[260px] flex-1">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.figure
                key={i}
                custom={dir}
                initial={{ opacity: 0, x: dir * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -40 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Speech bubble: every corner round except bottom-right */}
                <blockquote className="relative rounded-[40px] rounded-br-none bg-gold px-8 py-12 text-forest sm:px-14 sm:py-16">
                  {isSample && (
                    <span className="absolute left-6 top-5 rounded-full bg-forest px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-gold">
                      Mock quote · preview only, never on the live site
                    </span>
                  )}
                  <p className="text-[clamp(20px,2.4vw,28px)] font-medium leading-snug">“{t.quote}”</p>
                </blockquote>
                <figcaption className="mt-5 flex items-center justify-end gap-4">
                  <span className="text-right">
                    <span className="block text-[16px] font-bold text-mint">{t.name}</span>
                    <span className="block text-[14px] text-cream/70">{t.business}</span>
                  </span>
                  <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-cream/15 ring-2 ring-gold/60">
                    {photo ? (
                      <Image src={photo} alt="" fill sizes="64px" className="object-cover" />
                    ) : (
                      <span className="grid h-full w-full place-items-center text-[22px] font-bold text-cream/70">{t.name[0]}</span>
                    )}
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          {items.length > 1 && (
            <button type="button" onClick={() => go(1)} aria-label="Next quote" className="hidden h-11 w-11 shrink-0 place-items-center rounded-full bg-black/25 text-cream transition-colors hover:bg-black/40 sm:grid">
              →
            </button>
          )}
        </div>

        {items.length > 1 && (
          <div className="mt-6 flex justify-center gap-2 sm:hidden">
            <button type="button" onClick={() => go(-1)} aria-label="Previous quote" className="grid h-11 w-11 place-items-center rounded-full bg-black/25">←</button>
            <button type="button" onClick={() => go(1)} aria-label="Next quote" className="grid h-11 w-11 place-items-center rounded-full bg-black/25">→</button>
          </div>
        )}
      </div>
    </section>
  )
}
