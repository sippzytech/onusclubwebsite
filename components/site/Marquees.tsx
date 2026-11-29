import Image from 'next/image'
import { BUSINESS_TYPES, CARD_IMAGES } from '@/lib/site'
import { Eyebrow, Headline, Reveal } from './primitives'

// Both rows are duplicated once so the CSS animation (globals.css, .marquee)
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

export function CardGallery() {
  const items = [...CARD_IMAGES, ...CARD_IMAGES]
  return (
    <section className="overflow-hidden bg-sage py-24 sm:py-32">
      <div className="mx-auto max-w-[1180px] px-5 text-center sm:px-8">
        <Reveal>
          <Eyebrow>Your brand, your card</Eyebrow>
        </Reveal>
        <Headline
          text="It looks like *yours,* not ours."
          className="mx-auto mt-5 max-w-[760px] text-[clamp(36px,5.4vw,64px)] font-extrabold leading-[1.02] tracking-[-0.03em] text-forest"
        />
        <Reveal delay={0.15}>
          <p className="mx-auto mt-5 max-w-[540px] text-[18px] leading-relaxed text-muted">
            Your name, logo, colours and reward on every card. A café, a barber and a gym each get a card that feels like them.
          </p>
        </Reveal>
      </div>
      <div className="mt-14 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="marquee flex w-max gap-6 hover:[animation-play-state:paused]" style={{ ['--marquee-duration' as string]: '60s' }}>
          {items.map((c, i) => (
            <div
              key={i}
              className="w-[200px] shrink-0 transition-transform duration-300 hover:-translate-y-2 sm:w-[240px]"
              style={{ rotate: `${(i % 3) - 1}deg` }}
            >
              <Image src={c.src} alt={i < CARD_IMAGES.length ? c.alt : ''} width={480} height={614} className="h-auto w-full drop-shadow-[0_24px_30px_rgba(13,28,19,0.18)]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
