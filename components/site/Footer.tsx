import Image from 'next/image'
import { LOGIN_URL, NAV_LINKS, SIGNUP_URL } from '@/lib/site'

export default function Footer() {
  return (
    <footer className="bg-cream pt-20 text-forest">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Image src="/new_logo.png" alt="" width={48} height={48} className="h-12 w-12 object-contain" />
              <span className="text-[20px] font-bold tracking-tight">OnUsClub</span>
            </div>
            <p className="mt-4 max-w-[300px] text-[15px] leading-relaxed text-muted">
              Digital loyalty cards for Apple &amp; Google Wallet. Made in the Netherlands for local businesses.
            </p>
          </div>
          <div>
            <div className="text-[13px] font-semibold uppercase tracking-[0.14em] text-muted">Product</div>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {NAV_LINKS.map(l => <li key={l.href}><a href={l.href} className="hover:text-gold">{l.label}</a></li>)}
              <li><a href="#demo" className="hover:text-gold">Book a demo</a></li>
            </ul>
          </div>
          <div>
            <div className="text-[13px] font-semibold uppercase tracking-[0.14em] text-muted">Account</div>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              <li><a href={SIGNUP_URL} className="hover:text-gold">Start free</a></li>
              <li><a href={LOGIN_URL} className="hover:text-gold">Log in</a></li>
              <li><a href="mailto:support@onusclub.com" className="hover:text-gold">support@onusclub.com</a></li>
            </ul>
          </div>
          <div>
            <div className="text-[13px] font-semibold uppercase tracking-[0.14em] text-muted">Legal</div>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              <li><a href="/privacy" className="hover:text-gold">Privacy policy</a></li>
              <li><a href="/terms" className="hover:text-gold">Terms of service</a></li>
              <li><a href="/gdpr" className="hover:text-gold">GDPR</a></li>
            </ul>
          </div>
        </div>

        {/* Oversized wordmark, cropped by the page edge */}
        <div aria-hidden className="mt-16 select-none overflow-hidden text-center text-[clamp(64px,17vw,240px)] font-extrabold leading-[0.8] tracking-[-0.05em] text-forest/[0.07]">
          OnUsClub
        </div>

        <div className="flex flex-col gap-3 border-t border-forest/10 py-6 text-[13px] text-muted md:flex-row md:justify-between">
          <span>© {new Date().getFullYear()} OnUsClub. All rights reserved.</span>
          <span>Apple Wallet is a trademark of Apple Inc. Google Wallet is a trademark of Google LLC.</span>
        </div>
      </div>
    </footer>
  )
}
