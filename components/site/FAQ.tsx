'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Eyebrow, Headline, Reveal } from './primitives'
import { FAQS } from '@/lib/site'
import { cn } from '@/lib/utils'

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1180px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Reveal><Eyebrow>FAQ</Eyebrow></Reveal>
          <Headline
            text="Questions, *answered.*"
            className="mt-5 text-[clamp(34px,5vw,60px)] font-extrabold leading-[1.04] tracking-[-0.03em] text-forest"
          />
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-[340px] text-[17px] leading-relaxed text-muted">
              Something else on your mind? Email{' '}
              <a href="mailto:support@onusclub.com" className="font-semibold text-forest underline decoration-gold decoration-2 underline-offset-4">
                support@onusclub.com
              </a>
              .
            </p>
          </Reveal>
        </div>

        <div className="divide-y divide-forest/10 border-y border-forest/10">
          {FAQS.map((item, i) => {
            const isOpen = open === i
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="text-[18px] font-semibold text-forest sm:text-[20px]">{item.q}</span>
                  <span
                    className={cn(
                      'grid h-9 w-9 shrink-0 place-items-center rounded-full text-[20px] transition-all duration-300',
                      isOpen ? 'rotate-45 bg-forest text-cream' : 'bg-forest/[0.06] text-forest',
                    )}
                  >
                    +
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[620px] pb-6 text-[16px] leading-relaxed text-muted">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
