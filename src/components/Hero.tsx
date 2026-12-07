import { ArrowDownRight, Play } from 'lucide-react'
import { PROFILE } from '../data/works'
import { RevealLine } from './MotionPrimitives'

interface HeroProps {
  onOpenReel: () => void
  onExploreWorks: () => void
}

export function Hero({ onOpenReel, onExploreWorks }: HeroProps) {
  return (
    <section id="top" className="scroll-mt-20 pt-28 pb-10 md:pt-32 md:pb-14">
      <div className="mx-auto max-w-[1440px] px-6 md:px-14">
        <h1 className="font-display text-[clamp(3.1rem,7.2vw,6.4rem)] font-bold leading-[0.98] tracking-[-0.045em] text-ink">
          <RevealLine immediate delay={0.03}>
            Rohan Ranganathan
          </RevealLine>
        </h1>

        <div className="mt-6 grid grid-cols-1 gap-6 pb-10 rule-strong-b lg:grid-cols-12 lg:items-end">
          <p className="max-w-2xl text-[16.5px] leading-[1.6] text-ink-muted md:text-[18px] lg:col-span-8">
            {PROFILE.heroSummary}
          </p>

          <div className="flex flex-wrap items-center gap-6 lg:col-span-4 lg:justify-end">
            <button
              type="button"
              onClick={onExploreWorks}
              className="group inline-flex min-h-[44px] items-center gap-2 bg-ink px-5 py-3 text-[13px] font-semibold tracking-[-0.01em] text-paper transition-colors hover:bg-oxide"
            >
              <span>Selected Works</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>
            <button
              type="button"
              onClick={onOpenReel}
              className="inline-flex min-h-[44px] items-center gap-2 px-2 text-[13px] font-semibold text-ink transition-colors hover:text-oxide"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>Frame Reel</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
