import { BUSINESS_TYPES } from '@/lib/site'

// The row is duplicated once so the CSS animation (globals.css, .marquee)
// can slide exactly -50% and loop without a seam.

export function BusinessMarquee() {
  const items = [...BUSINESS_TYPES, ...BUSINESS_TYPES]
  return (
    <div className="relative overflow-hidden border-y border-forest/10 bg-cream py-5 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <div className="marquee flex w-max gap-3" style={{ ['--marquee-duration' as string]: '40s' }}>
        {items.map((b, i) => (
          <span key={i} className="flex items-center gap-3 whitespace-nowrap rounded-full bg-white px-5 py-2.5 text-[15px] font-semibold text-forest shadow-[0_1px_0_rgba(20,39,28,0.06)]">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            {b}
          </span>
        ))}
      </div>
    </div>
  )
}
