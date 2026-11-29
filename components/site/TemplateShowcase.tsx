import { ButtonLink, Eyebrow, Headline, Reveal } from './primitives'
import { WalletPass } from './WalletPass'
import { SIGNUP_URL, TEMPLATE_SHOWCASE } from '@/lib/site'
import { cn } from '@/lib/utils'

// Card templates, shown the way Fizens shows testimonials: a heading on the
// left, two columns of passes drifting vertically in opposite directions on
// the right, faded out at the top and bottom.

const COLUMNS = [
  TEMPLATE_SHOWCASE.filter((_, i) => i % 2 === 0),
  TEMPLATE_SHOWCASE.filter((_, i) => i % 2 === 1),
]

const FACTS = ['24 ready-made templates', '10 stamp icons', 'Your logo, colours and reward']

export default function TemplateShowcase() {
  return (
    <section id="templates" className="overflow-hidden bg-sage py-24 sm:py-28">
      <div className="mx-auto grid max-w-[1180px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="text-center lg:text-left">
          <Reveal><Eyebrow>Card templates</Eyebrow></Reveal>
          <Headline
            text="Your card, *your colours.*"
            className="mt-5 text-[clamp(36px,5.4vw,64px)] font-extrabold leading-[1.02] tracking-[-0.03em] text-forest"
          />
          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-[420px] text-[18px] leading-relaxed text-muted lg:mx-0">
              Start from a template made for your trade, then add your own logo, colours and reward. It’s ready to scan in minutes.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <ul className="mt-8 flex flex-wrap justify-center gap-2 lg:justify-start">
              {FACTS.map(f => (
                <li key={f} className="rounded-full bg-white px-4 py-2 text-[14px] font-semibold text-forest">{f}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.2} className="mt-9">
            <ButtonLink href={SIGNUP_URL} variant="forest">Design your card</ButtonLink>
          </Reveal>
        </div>

        <div
          className="relative grid h-[560px] grid-cols-2 gap-4 overflow-hidden sm:h-[640px] sm:gap-5 [mask-image:linear-gradient(to_bottom,transparent,#000_14%,#000_86%,transparent)]"
          aria-label="Example loyalty cards made from OnUsClub templates"
        >
          {COLUMNS.map((col, c) => (
            <div key={c} className={cn('group', c === 1 && 'pt-16')}>
              <div
                className={cn('flex flex-col gap-4 group-hover:[animation-play-state:paused] sm:gap-5', c === 0 ? 'marquee-y' : 'marquee-y-reverse')}
                style={{ ['--marquee-duration' as string]: c === 0 ? '46s' : '52s' }}
              >
                {[...col, ...col].map((t, i) => (
                  <div key={i} className="@container" aria-hidden={i >= col.length}>
                    <WalletPass filled={t.filled} total={t.total} name={t.name} reward={t.reward} member={t.member} code={t.name.slice(0, 2).toUpperCase() + (i % 9) + 'Q'} design={t.design} strip={t.strip} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
