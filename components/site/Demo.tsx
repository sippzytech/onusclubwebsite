'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Phone } from './Phone'
import { LockScreen } from './Screens'
import { Eyebrow, Headline, Reveal } from './primitives'
import { cn } from '@/lib/utils'

// Demo request form. The submit path is unchanged from the previous
// FinalCTA: it posts to /api/leads (source "demo"), which forwards to the
// OnUsClub API with the server-held secret. Success is only shown once the
// lead is actually stored.

const BUSINESS_TYPES = [
  'Café / Coffee shop',
  'Restaurant / Bar',
  'Salon / Barber',
  'Gym / Fitness studio',
  'Dental practice',
  'Retail shop',
  'Other',
]

type Fields = { name: string; business: string; email: string; phone: string; type: string; message: string }
const EMPTY: Fields = { name: '', business: '', email: '', phone: '', type: '', message: '' }

const inputCls = (err?: string) =>
  cn(
    'w-full rounded-2xl border bg-white px-4 py-3.5 text-[15px] text-forest outline-none transition-[border-color,box-shadow] placeholder:text-forest/35 focus:border-forest focus:ring-4 focus:ring-forest/10',
    err ? 'border-[#c0392b]' : 'border-forest/15',
  )

function Field({ label, hint, error, htmlFor, children }: { label: string; hint?: string; error?: string; htmlFor: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between">
        <label htmlFor={htmlFor} className="text-[13px] font-semibold text-forest">{label}</label>
        {error ? <span className="text-[12px] text-[#c0392b]">{error}</span> : hint && <span className="text-[12px] text-muted">{hint}</span>}
      </div>
      {children}
    </div>
  )
}

export default function Demo() {
  const [form, setForm] = useState<Fields>(EMPTY)
  const [errors, setErrors] = useState<Partial<Fields>>({})
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState<string | null>(null)
  // Honeypot: hidden from humans, irresistible to bots that fill every input.
  const [website, setWebsite] = useState('')

  function validate() {
    const e: Partial<Fields> = {}
    if (!form.name.trim()) e.name = 'Required'
    if (!form.business.trim()) e.business = 'Required'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required'
    if (!form.type) e.type = 'Select a type'
    return e
  }

  async function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault()
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }

    setSending(true)
    setSendError(null)
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          source: 'demo',
          email: form.email.trim(),
          name: form.name.trim() || undefined,
          businessName: form.business.trim() || undefined,
          businessType: form.type || undefined,
          phone: form.phone.trim() || undefined,
          message: form.message.trim() || undefined,
          website,
        }),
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

  function set(field: keyof Fields) {
    return (ev: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setForm(f => ({ ...f, [field]: ev.target.value }))
      setErrors(e => ({ ...e, [field]: undefined }))
    }
  }

  return (
    <section id="demo" className="relative overflow-hidden bg-forest py-24 text-cream sm:py-32">
      <div className="relative mx-auto grid max-w-[1180px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="text-center lg:text-left">
          <Reveal><Eyebrow dark>Book a demo</Eyebrow></Reveal>
          <Headline
            text="See your own card in *ten minutes.*"
            className="mt-5 text-[clamp(34px,5vw,60px)] font-extrabold leading-[1.04] tracking-[-0.03em]"
          />
          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-[440px] text-[18px] leading-relaxed text-cream/70 lg:mx-0">
              We’ll set up a live wallet card for your business during a short call, so you can see exactly what your customers will see.
            </p>
          </Reveal>
          <Reveal delay={0.2} className="mx-auto mt-10 hidden w-[220px] lg:mx-0 lg:block">
            <div className="-rotate-3">
              <Phone>
                <LockScreen title="Your demo card is ready ✨" body="Tap to add it to your wallet." />
              </Phone>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="rounded-[32px] bg-cream p-6 text-forest sm:p-9">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div key="ok" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="py-16 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 16, delay: 0.1 }}
                    className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-forest text-[26px] text-gold"
                  >
                    ✓
                  </motion.div>
                  <h3 className="mt-6 text-[26px] font-bold tracking-tight">Request received</h3>
                  <p className="mx-auto mt-2 max-w-[320px] text-[16px] text-muted">We’ll be in touch within one business day to book your demo.</p>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={handleSubmit} noValidate exit={{ opacity: 0 }} className="grid gap-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Your name" htmlFor="d-name" error={errors.name}>
                      <input id="d-name" className={inputCls(errors.name)} placeholder="Jane Smith" value={form.name} onChange={set('name')} autoComplete="name" />
                    </Field>
                    <Field label="Business name" htmlFor="d-biz" error={errors.business}>
                      <input id="d-biz" className={inputCls(errors.business)} placeholder="Café Bloom" value={form.business} onChange={set('business')} autoComplete="organization" />
                    </Field>
                    <Field label="Email" htmlFor="d-email" error={errors.email}>
                      <input id="d-email" type="email" className={inputCls(errors.email)} placeholder="jane@cafebloom.nl" value={form.email} onChange={set('email')} autoComplete="email" />
                    </Field>
                    <Field label="Phone" htmlFor="d-phone" hint="Optional">
                      <input id="d-phone" type="tel" className={inputCls()} placeholder="+31 6 12345678" value={form.phone} onChange={set('phone')} autoComplete="tel" />
                    </Field>
                  </div>
                  <Field label="Type of business" htmlFor="d-type" error={errors.type}>
                    <select id="d-type" className={cn(inputCls(errors.type), !form.type && 'text-forest/40')} value={form.type} onChange={set('type')}>
                      <option value="" disabled>Select your business type</option>
                      {BUSINESS_TYPES.map(t => <option key={t} value={t} className="text-forest">{t}</option>)}
                    </select>
                  </Field>
                  <Field label="Anything we should know?" htmlFor="d-msg" hint="Optional">
                    <textarea id="d-msg" rows={3} className={cn(inputCls(), 'resize-none')} placeholder="Number of locations, questions…" value={form.message} onChange={set('message')} />
                  </Field>

                  {/* Honeypot, hidden from people and assistive tech */}
                  <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                    <label htmlFor="website">Website</label>
                    <input id="website" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={e => setWebsite(e.target.value)} />
                  </div>

                  {sendError && <p role="alert" className="rounded-2xl bg-[#c0392b]/10 px-4 py-3 text-[14px] text-[#a2301f]">{sendError}</p>}

                  <button
                    type="submit"
                    disabled={sending}
                    className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-4 text-[16px] font-semibold text-cream transition-colors hover:bg-[#1d3828] disabled:opacity-60"
                  >
                    {sending ? 'Sending…' : 'Book my demo →'}
                  </button>
                  <p className="text-center text-[12px] text-muted">
                    We use these details only to contact you about OnUsClub. See our{' '}
                    <a href="/privacy" className="underline underline-offset-2">privacy policy</a>.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
