'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Eyebrow, Headline, Reveal } from './primitives'
import { PRICING, SIGNUP_URL } from '@/lib/site'
import { cn } from '@/lib/utils'

export default function Pricing() {
  const [yearly, setYearly] = useState(false)
  const price = yearly ? PRICING.yearlyPerMonth : PRICING.monthly

  return (
    <section id="pricing" className="relative overflow-hidden bg-forest py-24 text-cream sm:py-32">
      <div aria-hidden className="pointer-events-none absolute -left-40 bottom-0 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(176,137,79,0.18),transparent_65%)]" />
      <div className="relative mx-auto max-w-[1080px] px-5 sm:px-8">
        <div className="text-center">
          <Reveal><Eyebrow dark>Pricing</Eyebrow></Reveal>
          <Headline
            text="One plan. *Everything included.*"
            className="mx-auto mt-5 max-w-[760px] text-[clamp(34px,5vw,60px)] font-extrabold leading-[1.04] tracking-[-0.03em]"
          />
          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-[460px] text-[18px] text-cream/70">No per-customer fees, no setup costs. Cancel any time.</p>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="mt-14 grid overflow-hidden rounded-[32px] bg-cream text-forest md:grid-cols-[0.95fr_1.05fr]">
            <div className="flex flex-col p-8 sm:p-10">
              <div className="inline-flex self-start rounded-full bg-forest/[0.06] p-1 text-[14px] font-semibold">
                {(['Monthly', 'Yearly'] as const).map(label => {
                  const active = (label === 'Yearly') === yearly
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setYearly(label === 'Yearly')}
                      className={cn('relative rounded-full px-5 py-2 transition-colors', active ? 'text-cream' : 'text-forest/60')}
                    >
                      {active && <motion.span layoutId="billing" className="absolute inset-0 rounded-full bg-forest" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                      <span className="relative">{label}</span>
                    </button>
                  )
                })}
              </div>

              <div className="mt-8 flex items-end gap-2">
                <span className="mb-3 text-[28px] font-bold text-gold">€</span>
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={price}
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -30, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 26 }}
                    className="text-[96px] font-extrabold leading-none tracking-[-0.05em]"
                  >
                    {price}
                  </motion.span>
                </AnimatePresence>
                <span className="mb-4 text-[16px] text-muted">/ month</span>
              </div>
              <div className="mt-2 h-6 text-[15px] text-muted">
                {yearly ? `Billed €${PRICING.yearlyTotal} a year. You save €${PRICING.monthly * 12 - PRICING.yearlyTotal}.` : 'Billed monthly. Intro rate of €18 for your first 3 months.'}
              </div>

              <a
                href={SIGNUP_URL}
                className="group mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-4 pt-4 text-[16px] font-semibold text-cream transition-colors hover:bg-[#1d3828] max-md:mt-8"
              >
                Start free <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
              </a>
              <div className="mt-3 text-center text-[13px] text-muted">No card needed to start</div>
            </div>

            <div className="bg-sage p-8 sm:p-10">
              <div className="text-[13px] font-semibold uppercase tracking-[0.14em] text-muted">Included</div>
              <ul className="mt-5 grid gap-3.5">
                {PRICING.included.map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: 12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.05 * i }}
                    className="flex items-center gap-3 text-[16px]"
                  >
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-forest text-[11px] text-gold">✓</span>
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
