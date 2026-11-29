'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { Eyebrow, Headline, Reveal, ButtonLink } from './primitives'
import { SETUP_STEPS, SIGNUP_URL } from '@/lib/site'

export default function Setup() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] })
  const line = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section className="bg-goldsoft py-24 sm:py-32">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="text-center">
          <Reveal><Eyebrow>Setup</Eyebrow></Reveal>
          <Headline
            text="Live before your *next coffee break.*"
            className="mx-auto mt-5 max-w-[800px] text-[clamp(34px,5vw,60px)] font-extrabold leading-[1.04] tracking-[-0.03em] text-forest"
          />
          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-[520px] text-[18px] leading-relaxed text-muted">
              A guided setup walks you through it. No hardware, no developer, no training for your staff.
            </p>
          </Reveal>
        </div>

        <div ref={ref} className="relative mt-16">
          {/* Line that draws itself between the steps as you scroll */}
          <div className="absolute left-[16%] right-[16%] top-8 hidden h-[2px] bg-forest/10 md:block">
            <motion.div className="h-full origin-left bg-gold" style={{ scaleX: line }} />
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {SETUP_STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.12}>
                <div className="relative text-center">
                  <div className="relative z-10 mx-auto grid h-16 w-16 place-items-center rounded-full bg-forest text-[22px] font-extrabold text-gold ring-8 ring-goldsoft">
                    {s.n}
                  </div>
                  <h3 className="mt-6 text-[22px] font-bold tracking-tight text-forest">{s.title}</h3>
                  <p className="mx-auto mt-2 max-w-[300px] text-[16px] leading-relaxed text-muted">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.2} className="mt-14 flex justify-center">
          <ButtonLink href={SIGNUP_URL} variant="forest">Set up your card</ButtonLink>
        </Reveal>
      </div>
    </section>
  )
}
