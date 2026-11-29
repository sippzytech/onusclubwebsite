'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, animate, motion, useInView, useReducedMotion } from 'motion/react'
import { Eyebrow, Headline, Reveal, useTicker } from './primitives'
import { cn } from '@/lib/utils'

// The café owner's dashboard, drawn as a browser window. Every tile mirrors
// something the real dashboard shows (OnUsClub-backend/apps/web/src/app/
// dashboard: Overview stats and activity feed, Analytics trend, busiest
// hours, new vs returning, customer segments). The figures are example data,
// labelled as such in the window.

const STATS = [
  { label: 'Active members', value: 248, prefix: '', suffix: '', note: '+31 this month' },
  { label: 'Stamps issued', value: 1312, prefix: '', suffix: '', note: 'last 30 days' },
  { label: 'Rewards redeemed', value: 96, prefix: '', suffix: '', note: 'last 30 days' },
  { label: 'Revenue', value: 8420, prefix: '€', suffix: '', note: 'avg sale €6.40' },
]

// Visits per day over 30 days, a gentle upward trend with weekend bumps.
const TREND = [31, 34, 29, 38, 44, 52, 47, 33, 36, 35, 41, 46, 55, 50, 37, 39, 36, 43, 49, 58, 54, 40, 42, 41, 47, 53, 62, 57, 44, 48]
const HOURS = [
  { h: '8', v: 38 }, { h: '9', v: 64 }, { h: '10', v: 52 }, { h: '11', v: 40 }, { h: '12', v: 71 },
  { h: '13', v: 58 }, { h: '14', v: 33 }, { h: '15', v: 45 }, { h: '16', v: 49 }, { h: '17', v: 26 },
]
const SEGMENTS = [
  { label: 'Champions', n: 42, cls: 'bg-[#2f6b4c] text-white' },
  { label: 'Promising', n: 31, cls: 'bg-mint text-forest' },
  { label: 'At risk', n: 18, cls: 'bg-[#f3d9a4] text-[#7a5414]' },
  { label: 'Sleeping', n: 12, cls: 'bg-forest/10 text-forest' },
]
const FEED = [
  { who: 'Emma de Vries', what: '+1 stamp', amt: '€4.20' },
  { who: 'Daan Bakker', what: 'Reward redeemed', amt: '' },
  { who: 'Sara Jansen', what: 'Joined Café Bloom', amt: '' },
  { who: 'Noah Visser', what: '+1 stamp', amt: '€7.80' },
  { who: 'Fleur Smit', what: '+1 stamp', amt: '€3.60' },
]

function CountUp({ to, prefix = '', run }: { to: number; prefix?: string; run: boolean }) {
  const [v, setV] = useState(0)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (!run || reduce) return
    const c = animate(0, to, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: n => setV(Math.round(n)) })
    return () => c.stop()
  }, [run, to, reduce])
  // Reduced motion skips the count and shows the final figure.
  return <>{prefix}{(reduce ? to : v).toLocaleString('en-US')}</>
}

function Trend({ run }: { run: boolean }) {
  const max = Math.max(...TREND)
  const pts = TREND.map((v, i) => [(i / (TREND.length - 1)) * 300, 100 - (v / max) * 86])
  const line = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ')
  return (
    <svg viewBox="0 0 300 104" className="h-32 w-full" preserveAspectRatio="none" aria-hidden>
      <defs>
        <linearGradient id="trendFill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#B0894F" stopOpacity="0.35" />
          <stop offset="1" stopColor="#B0894F" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d={`${line} L300 104 L0 104Z`}
        fill="url(#trendFill)"
        initial={{ opacity: 0 }}
        animate={run ? { opacity: 1 } : {}}
        transition={{ delay: 0.8, duration: 0.8 }}
      />
      <motion.path
        d={line}
        fill="none"
        stroke="#B0894F"
        strokeWidth="2.5"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0 }}
        animate={run ? { pathLength: 1 } : {}}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  )
}

export default function DashboardShowcase() {
  const winRef = useRef<HTMLDivElement>(null)
  const run = useInView(winRef, { once: true, margin: '0px 0px -15% 0px' })
  const tick = useTicker(FEED.length, 2200, 0)
  const feed = [0, 1, 2].map(k => FEED[(tick + k) % FEED.length])
  const hmax = Math.max(...HOURS.map(h => h.v))

  return (
    <section id="dashboard" className="overflow-hidden bg-sage py-24 sm:py-32">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="grid items-end gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <Reveal><Eyebrow>Your dashboard</Eyebrow></Reveal>
            <Headline
              text="See who comes back, *and when.*"
              className="mt-5 text-[clamp(34px,5vw,60px)] font-extrabold leading-[1.04] tracking-[-0.03em] text-forest"
            />
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-[420px] text-[17px] leading-relaxed text-muted lg:ml-auto">
              Every scan becomes a number you can use: members, visits, rewards and revenue, your busiest hours, and the regulars who are starting to slip away.
              Plus a short summary in your inbox every Monday.
            </p>
          </Reveal>
        </div>

        {/* Browser window */}
        <Reveal delay={0.15} className="mt-12">
          <div ref={winRef} className="overflow-hidden rounded-[22px] bg-white shadow-[0_40px_90px_-40px_rgba(13,28,19,0.45)] ring-1 ring-forest/10">
            <div className="flex items-center gap-3 border-b border-forest/10 bg-[#f6f5f1] px-4 py-3">
              <span className="flex gap-1.5">
                {['#ff5f57', '#febc2e', '#28c840'].map(c => <span key={c} className="h-3 w-3 rounded-full" style={{ background: c }} />)}
              </span>
              <span className="mx-auto flex items-center gap-2 rounded-full bg-white px-4 py-1 text-[12px] text-muted ring-1 ring-forest/10">
                <span aria-hidden>🔒</span> app.onusclub.com/dashboard
              </span>
              <span className="hidden rounded-full bg-gold/15 px-2.5 py-1 text-[11px] font-semibold text-[#8a6430] sm:inline">Example data</span>
            </div>

            <div className="grid gap-4 bg-[#fbfaf7] p-4 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">Café Bloom</div>
                  <div className="text-[22px] font-bold tracking-tight text-forest">Overview</div>
                </div>
                <div className="flex rounded-full bg-forest/[0.06] p-1 text-[12px] font-semibold">
                  {['7 days', '30 days', '90 days'].map(r => (
                    <span key={r} className={cn('rounded-full px-3 py-1.5', r === '30 days' ? 'bg-forest text-cream' : 'text-forest/60')}>{r}</span>
                  ))}
                </div>
              </div>

              {/* Stat tiles */}
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {STATS.map((s, i) => (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, y: 12 }}
                    animate={run ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.08 * i }}
                    className="rounded-2xl bg-white p-4 ring-1 ring-forest/10"
                  >
                    <div className="text-[12px] font-semibold text-muted">{s.label}</div>
                    <div className="mt-1 text-[26px] font-extrabold tabular-nums tracking-tight text-forest sm:text-[30px]">
                      <CountUp to={s.value} prefix={s.prefix} run={run} />
                    </div>
                    <div className="text-[12px] text-[#2f6b4c]">{s.note}</div>
                  </motion.div>
                ))}
              </div>

              <div className="grid gap-3 lg:grid-cols-[1.4fr_1fr]">
                {/* Visits trend */}
                <div className="rounded-2xl bg-white p-4 ring-1 ring-forest/10">
                  <div className="flex items-baseline justify-between">
                    <div className="text-[14px] font-bold text-forest">Visits</div>
                    <div className="text-[12px] text-muted">last 30 days · <span className="font-semibold text-[#2f6b4c]">+18%</span></div>
                  </div>
                  <div className="mt-3"><Trend run={run} /></div>
                </div>

                {/* Busiest hours */}
                <div className="rounded-2xl bg-white p-4 ring-1 ring-forest/10">
                  <div className="flex items-baseline justify-between">
                    <div className="text-[14px] font-bold text-forest">Busiest hours</div>
                    <div className="text-[12px] text-muted">peak 12:00</div>
                  </div>
                  <div className="mt-3 flex h-32 items-end gap-1.5">
                    {HOURS.map((h, i) => (
                      <div key={h.h} className="flex flex-1 flex-col items-center gap-1">
                        <motion.div
                          className={cn('w-full origin-bottom rounded-t-md', h.v === hmax ? 'bg-gold' : 'bg-forest/80')}
                          style={{ height: `${(h.v / hmax) * 100}px` }}
                          initial={{ scaleY: 0 }}
                          animate={run ? { scaleY: 1 } : {}}
                          transition={{ delay: 0.3 + i * 0.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        />
                        <span className="text-[10px] tabular-nums text-muted">{h.h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid gap-3 lg:grid-cols-3">
                {/* New vs returning */}
                <div className="flex items-center gap-4 rounded-2xl bg-white p-4 ring-1 ring-forest/10">
                  <svg viewBox="0 0 36 36" className="h-20 w-20 shrink-0 -rotate-90" aria-hidden>
                    <circle cx="18" cy="18" r="15.9" fill="none" stroke="#e6ebdf" strokeWidth="5" />
                    <motion.circle
                      cx="18" cy="18" r="15.9" fill="none" stroke="#14271C" strokeWidth="5" strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={run ? { pathLength: 0.62 } : {}}
                      transition={{ delay: 0.4, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </svg>
                  <div>
                    <div className="text-[14px] font-bold text-forest">New vs returning</div>
                    <div className="mt-1 text-[13px] text-muted"><span className="font-bold text-forest">62%</span> of visits are regulars</div>
                    <div className="text-[13px] text-muted"><span className="font-bold text-forest">38%</span> first-timers</div>
                  </div>
                </div>

                {/* Segments */}
                <div className="rounded-2xl bg-white p-4 ring-1 ring-forest/10">
                  <div className="text-[14px] font-bold text-forest">Customer groups</div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {SEGMENTS.map((g, i) => (
                      <motion.span
                        key={g.label}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={run ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: 0.5 + i * 0.08 }}
                        className={cn('rounded-full px-3 py-1.5 text-[12px] font-semibold', g.cls)}
                      >
                        {g.label} · {g.n}
                      </motion.span>
                    ))}
                  </div>
                  <div className="mt-3 text-[12px] text-muted">18 regulars haven’t been in for a while. Send them a nudge.</div>
                </div>

                {/* Live activity */}
                <div className="rounded-2xl bg-white p-4 ring-1 ring-forest/10">
                  <div className="flex items-center justify-between">
                    <div className="text-[14px] font-bold text-forest">Activity</div>
                    <span className="flex items-center gap-1.5 text-[11px] font-semibold text-[#2f6b4c]">
                      <motion.span className="h-1.5 w-1.5 rounded-full bg-[#2f6b4c]" animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.4, repeat: Infinity }} />
                      Live
                    </span>
                  </div>
                  <ul className="mt-2 h-[96px] overflow-hidden">
                    <AnimatePresence initial={false}>
                      {feed.map((f, k) => (
                        <motion.li
                          key={`${f.who}-${tick}-${k}`}
                          layout
                          initial={k === 0 ? { opacity: 0, y: -12 } : false}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.35 }}
                          className="flex items-center justify-between border-b border-forest/5 py-[7px] text-[12.5px] last:border-0"
                        >
                          <span className="min-w-0 truncate">
                            <span className="font-semibold text-forest">{f.who}</span>{' '}
                            <span className="text-muted">{f.what}</span>
                          </span>
                          <span className="shrink-0 tabular-nums text-muted">{f.amt || 'now'}</span>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
