'use client'

import { useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'motion/react'
import { Headline, Reveal } from './primitives'
import { EndlessWave } from './EndlessWave'
import { TESTIMONIALS } from '@/lib/site'

// Tellet-style quote carousel: one large speech-bubble card at a time on a
// dark green panel, name and photo underneath, arrows to move.
//
// Renders only real quotes from TESTIMONIALS. With none, production shows
// nothing; development shows a clearly labelled sample so the layout can be
// reviewed without anything invented ever shipping.

// Placeholder quotes so the design can be reviewed in development with
// realistic content. The names are invented, so they must never ship: the
// component returns null in production while TESTIMONIALS is empty, and the
// NODE_ENV check (replaced at build time) drops the text from the live bundle.
const SAMPLE = process.env.NODE_ENV === 'production' ? [] : [
  {
    quote: 'Our regulars stopped asking for paper cards in the first week. They just hold up their phone and the stamp is there before I’ve finished the coffee.',
    name: 'Lotte de Vries',
    business: 'Koffiebar De Hoek, Utrecht',
  },
  {
    quote: 'Setup took one evening. The birthday message alone brought back customers we hadn’t seen in months.',
    name: 'Youssef El Amrani',
    business: 'Kapper Noord, Amsterdam',
  },
  {
    quote: 'My staff love that there’s nothing to remember. Scan, done, next customer.',
    name: 'Inge Bakker',
    business: 'Bakkerij Bakker, Rotterdam',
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
      {/* Endless wave behind the card */}
      <EndlessWave color="#F4F1E9" className="top-1/2 h-[320px] -translate-y-1/2 opacity-[0.08]" />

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
