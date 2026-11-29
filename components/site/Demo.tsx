'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { EndlessWave } from './EndlessWave'
import { Eyebrow, Headline, Reveal } from './primitives'
import { cn } from '@/lib/utils'

// Demo request: name and email only. The submit path is unchanged from the
// original FinalCTA: it posts to /api/leads (source "demo"), which forwards
// to the OnUsClub API with the server-held secret. Success is only shown
// once the lead is actually stored.

const POINTS = ['10-minute call, no commitment', 'Your own card, set up live', 'Works on any iPhone or Android']

export default function Demo() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({})
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState<string | null>(null)
  // Honeypot: hidden from humans, irresistible to bots that fill every input.
  const [website, setWebsite] = useState('')

  async function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault()
    const e: typeof errors = {}
    if (!name.trim()) e.name = 'Please add your name'
    if (!/\S+@\S+\.\S+/.test(email.trim())) e.email = 'Please add a valid email'
    if (e.name || e.email) { setErrors(e); return }

    setSending(true)
    setSendError(null)
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ source: 'demo', email: email.trim(), name: name.trim(), website }),
      })
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string }
      if (!res.ok || !data.ok) {
        setSendError(data.error ?? 'Something went wrong. Please try again.')
        return
      }
      setSubmitted(true)
    } catch {
      setSendError('Could not reach the server. Please check your connection and try again.')
    } finally {
      setSending(false)
    }
  }

  const field = (err?: string) =>
    cn(
      'h-14 w-full rounded-full bg-cream px-6 text-[16px] text-forest outline-none ring-2 transition placeholder:text-forest/40 focus:ring-gold',
      err ? 'ring-[#e07a5f]' : 'ring-transparent',
    )

  return (
    <section id="demo" className="relative overflow-hidden bg-forest py-24 text-cream sm:py-32">
      <EndlessWave color="#F4F1E9" className="top-1/2 h-[300px] -translate-y-1/2 opacity-[0.05]" duration={24} />

      <div className="relative mx-auto max-w-[820px] px-5 text-center sm:px-8">
        <Reveal><Eyebrow dark>Book a demo</Eyebrow></Reveal>
        <Headline
          text="See your own card in *ten minutes.*"
          className="mt-5 text-[clamp(36px,5.4vw,64px)] font-extrabold leading-[1.04] tracking-[-0.03em]"
        />
        <Reveal delay={0.1}>
          <p className="mx-auto mt-5 max-w-[520px] text-[18px] leading-relaxed text-cream/70">
            Leave your name and email. We’ll set up a live wallet card for your business on a short call.
          </p>
        </Reveal>

        <Reveal delay={0.15} className="mt-10">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="ok"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mx-auto flex max-w-[520px] items-center gap-4 rounded-[28px] bg-cream p-5 text-left text-forest"
              >
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 16, delay: 0.1 }}
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-forest text-[20px] text-gold"
                >
                  ✓
                </motion.span>
                <span>
                  <span className="block text-[18px] font-bold">Thanks, {name.trim().split(' ')[0]}!</span>
                  <span className="block text-[15px] text-muted">We’ll email you within one business day to book your demo.</span>
                </span>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={handleSubmit} noValidate exit={{ opacity: 0 }} className="relative mx-auto max-w-[780px]">
                <div className="flex flex-col gap-3 rounded-[36px] bg-white/[0.07] p-2 ring-1 ring-cream/10 sm:flex-row sm:rounded-full">
                  <label className="sr-only" htmlFor="d-name">Your name</label>
                  <input
                    id="d-name"
                    // Name stays compact; email gets the remaining width.
                    className={cn(field(errors.name), 'sm:w-[200px] sm:flex-none')}
                    placeholder="Your name"
                    autoComplete="name"
                    value={name}
                    onChange={e => { setName(e.target.value); setErrors(x => ({ ...x, name: undefined })) }}
                    aria-invalid={!!errors.name}
                  />
                  <label className="sr-only" htmlFor="d-email">Email address</label>
                  <input
                    id="d-email"
                    type="email"
                    className={cn(field(errors.email), 'sm:min-w-0 sm:flex-1')}
                    placeholder="Email address"
                    autoComplete="email"
                    value={email}
                    onChange={e => { setEmail(e.target.value); setErrors(x => ({ ...x, email: undefined })) }}
                    aria-invalid={!!errors.email}
                  />
                  <button
                    type="submit"
                    disabled={sending}
                    className="h-14 shrink-0 rounded-full bg-gold px-7 text-[16px] font-semibold text-forest transition-colors hover:bg-[#c09a5f] disabled:opacity-60"
                  >
                    {sending ? 'Sending…' : 'Book my demo →'}
                  </button>
                </div>

                {/* Honeypot, hidden from people and assistive tech */}
                <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                  <label htmlFor="website">Website</label>
                  <input id="website" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={e => setWebsite(e.target.value)} />
                </div>

                {(errors.name || errors.email || sendError) && (
                  <p role="alert" className="mt-3 text-[14px] text-[#f2b8a6]">
                    {errors.name ?? errors.email ?? sendError}
                  </p>
                )}
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>

        <Reveal delay={0.2}>
          <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[14px] text-cream/70">
            {POINTS.map(p => (
              <li key={p} className="flex items-center gap-2">
                <span className="grid h-4 w-4 place-items-center rounded-full bg-gold text-[9px] text-forest">✓</span>
                {p}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[12px] text-cream/45">
            We only use your details to contact you about OnUsClub. See our{' '}
            <a href="/privacy" className="underline underline-offset-2 hover:text-cream/70">privacy policy</a>.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
