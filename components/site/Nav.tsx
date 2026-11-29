'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { LOGIN_URL, NAV_LINKS, SIGNUP_URL } from '@/lib/site'
import { cn } from '@/lib/utils'

export default function Nav() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useMotionValueEvent(scrollY, 'change', v => setScrolled(v > 24))

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:pt-4">
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'mx-auto flex max-w-[1180px] items-center justify-between rounded-full bg-forest py-2 pl-3 pr-2 text-cream ring-1 ring-cream/10 transition-shadow duration-300',
          scrolled && 'shadow-[0_14px_40px_-18px_rgba(13,28,19,0.6)]',
        )}
      >
        <Link href="/" className="flex items-center gap-2.5" aria-label="OnUsClub home">
          <Image src="/new_logo.png" alt="" width={40} height={40} className="h-9 w-9 rounded-full bg-cream object-contain" priority />
          <span className="text-[17px] font-bold tracking-tight">OnUsClub</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map(l => (
            <a key={l.href} href={l.href} className="rounded-full px-4 py-2 text-[15px] text-cream/80 transition-colors hover:bg-cream/10 hover:text-cream">
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <a href={LOGIN_URL} className="rounded-full border border-cream/25 px-5 py-2.5 text-[15px] font-semibold transition-colors hover:border-cream/60">
            Log in
          </a>
          <a href={SIGNUP_URL} className="rounded-full bg-gold px-5 py-2.5 text-[15px] font-semibold text-forest transition-colors hover:bg-[#c09a5f]">
            Start free
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen(o => !o)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="grid h-10 w-10 place-items-center rounded-full bg-cream/10 md:hidden"
        >
          <span className="relative block h-3 w-4">
            <span className={cn('absolute left-0 h-[1.5px] w-4 bg-cream transition-all', open ? 'top-1.5 rotate-45' : 'top-0')} />
            <span className={cn('absolute left-0 top-1.5 h-[1.5px] w-4 bg-cream transition-opacity', open && 'opacity-0')} />
            <span className={cn('absolute left-0 h-[1.5px] w-4 bg-cream transition-all', open ? 'top-1.5 -rotate-45' : 'top-3')} />
          </span>
        </button>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mx-auto mt-2 max-w-[1180px] rounded-3xl bg-forest p-3 text-cream shadow-xl md:hidden"
          >
            {NAV_LINKS.map(l => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 text-[16px] hover:bg-cream/10">
                {l.label}
              </a>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2">
              <a href={LOGIN_URL} className="rounded-full border border-cream/25 py-3 text-center font-semibold">Log in</a>
              <a href={SIGNUP_URL} className="rounded-full bg-gold py-3 text-center font-semibold text-forest">Start free</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
