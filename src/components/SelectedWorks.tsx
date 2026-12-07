import { ArrowUpRight } from 'lucide-react'
import { SELECTED_WORKS, type FilmWork } from '../data/works'
import { CinemaPlate, RevealLine } from './MotionPrimitives'

interface SelectedWorksProps {
  onSelectWork: (work: FilmWork) => void
  isTransitioning: boolean
}

function WorkChapterRow({
  work,
  onSelectWork,
  isTransitioning,
}: {
  work: FilmWork
  onSelectWork: (work: FilmWork) => void
  isTransitioning: boolean
}) {
  return (
    <article className="grid grid-cols-1 gap-8 py-12 md:py-16 lg:grid-cols-12 lg:items-center lg:gap-12">
      <div className="lg:col-span-5 lg:pr-6">
        <div className="flex items-center gap-2.5 text-[13px] font-medium text-ink-faint">
          <span>{work.role}</span>
          <span>·</span>
          <span className="text-oxide">{work.year}</span>
        </div>

        <h3 className="mt-2 font-display text-[clamp(2.1rem,3.5vw,3.3rem)] font-bold leading-[0.98] tracking-[-0.035em] text-ink">
          <button
            type="button"
            onClick={() => onSelectWork(work)}
            className="inline-flex min-h-[44px] items-center text-left transition-colors hover:text-oxide"
          >
            {work.title}
          </button>
        </h3>

        <p className="mt-4 max-w-md text-[15.5px] leading-[1.6] text-ink-muted">
          {work.logline}
        </p>

        <div className="mt-5">
          <button
            type="button"
            onClick={() => onSelectWork(work)}
            className="group inline-flex min-h-[44px] items-center gap-2 border-b border-ink/30 py-2 text-[13px] font-semibold text-ink transition-colors hover:border-oxide hover:text-oxide"
          >
            <span>Open Film Dossier</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>

      <div className="lg:col-span-7">
        <button
          type="button"
          onClick={() => onSelectWork(work)}
          aria-label={`Open dossier for ${work.title}`}
          className="group block w-full text-left"
        >
          <CinemaPlate
            src={work.still}
            alt={`${work.title} — ${work.stillCaption}`}
            aspectClass="aspect-[16/9]"
            transitionName={
              isTransitioning ? undefined : `film-plate-${work.id}`
            }
          />
        </button>
      </div>
    </article>
  )
}

export function SelectedWorks({
  onSelectWork,
  isTransitioning,
}: SelectedWorksProps) {
  const directedWorks = SELECTED_WORKS.filter((w) => w.group === 'directed')
  const collaborations = SELECTED_WORKS.filter(
    (w) => w.group === 'collaborations',
  )

  return (
    <section id="works" className="scroll-mt-20 pb-8">
      <div className="mx-auto max-w-[1440px] px-6 md:px-14">
        <div className="flex flex-col justify-between gap-4 pt-2 pb-6 rule-b md:flex-row md:items-end">
          <h2 className="font-display text-[clamp(1.8rem,3.2vw,2.75rem)] font-bold leading-[1] tracking-[-0.03em] text-ink">
            <RevealLine immediate>Directed Works</RevealLine>
          </h2>
          <p className="text-[13.5px] text-ink-muted">
            Narrative &amp; documentary features in development and production
          </p>
        </div>

        <div className="divide-y divide-ink/15">
          {directedWorks.map((work) => (
            <WorkChapterRow
              key={work.id}
              work={work}
              onSelectWork={onSelectWork}
              isTransitioning={isTransitioning}
            />
          ))}
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 pt-12 pb-6 rule-strong-t rule-b md:flex-row md:items-end">
          <h2 className="font-display text-[clamp(1.8rem,3.2vw,2.75rem)] font-bold leading-[1] tracking-[-0.03em] text-ink">
            <RevealLine>Collaborations &amp; Cinematography</RevealLine>
          </h2>
          <p className="text-[13.5px] text-ink-muted">
            Associate direction, assistant direction, and director of photography credits
          </p>
        </div>

        <div className="divide-y divide-ink/15">
          {collaborations.map((work) => (
            <WorkChapterRow
              key={work.id}
              work={work}
              onSelectWork={onSelectWork}
              isTransitioning={isTransitioning}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
