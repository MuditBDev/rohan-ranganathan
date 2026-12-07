import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import {
  COMPLETE_INDEX,
  SELECTED_WORKS,
  type ArchiveEntry,
  type FilmWork,
  type WorkCategory,
} from '../data/works'
import { EXPO_EASE, RevealLine } from './MotionPrimitives'

export type IndexFilter = 'All' | WorkCategory

interface FilmographyIndexProps {
  activeFilter: IndexFilter
  onFilterChange: (filter: IndexFilter) => void
  onSelectWork: (work: FilmWork) => void
}

const FILTERS: IndexFilter[] = [
  'All',
  'Directing',
  'Associate / AD',
  'Cinematography & Art',
]

export function FilmographyIndex({
  activeFilter,
  onFilterChange,
  onSelectWork,
}: FilmographyIndexProps) {
  const [hoveredEntry, setHoveredEntry] = useState<ArchiveEntry | null>(null)

  const filtered = useMemo(() => {
    if (activeFilter === 'All') return COMPLETE_INDEX
    return COMPLETE_INDEX.filter((item) =>
      item.categories.includes(activeFilter),
    )
  }, [activeFilter])

  const activeWorkPreview = useMemo(() => {
    const targetId = hoveredEntry
      ? hoveredEntry.workId
      : SELECTED_WORKS[0].id
    if (!targetId) return null
    return SELECTED_WORKS.find((w) => w.id === targetId) ?? null
  }, [hoveredEntry])

  return (
    <section id="index" className="scroll-mt-20 py-20 md:py-28 rule-strong-t">
      <div className="mx-auto max-w-[1440px] px-6 md:px-14">
        <div className="flex flex-col justify-between gap-6 pb-8 rule-strong-b lg:flex-row lg:items-end">
          <h2 className="font-display text-[clamp(2.2rem,4.5vw,3.8rem)] font-bold leading-[0.96] tracking-[-0.035em] text-ink">
            <RevealLine>Credits &amp; Archive</RevealLine>
          </h2>

          <div
            role="group"
            aria-label="Filter credits by discipline"
            className="flex flex-wrap gap-x-5 gap-y-1 border-b border-ink/15"
          >
            {FILTERS.map((filter) => {
              const active = filter === activeFilter
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onFilterChange(filter)}
                  className={`relative inline-flex min-h-[44px] items-center px-1 text-[13px] font-medium transition-colors ${
                    active ? 'text-ink' : 'text-ink-faint hover:text-ink'
                  }`}
                >
                  {filter}
                  {active && (
                    <motion.span
                      layoutId="indexFilterUnderline"
                      transition={{ duration: 0.25, ease: EXPO_EASE }}
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-ink"
                    />
                  )}
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-9">
            <div className="hidden grid-cols-12 gap-4 pb-3 rule-b text-[12px] font-medium text-ink-faint md:grid">
              <div className="col-span-2">Stage / Year</div>
              <div className="col-span-4">Title</div>
              <div className="col-span-3">Credit</div>
              <div className="col-span-3 text-right">Notes</div>
            </div>

            <div className="divide-y divide-ink/15 border-b border-ink/15">
              {filtered.map((entry) => {
                const linkedWork = entry.workId
                  ? SELECTED_WORKS.find((w) => w.id === entry.workId)
                  : undefined

                if (linkedWork) {
                  return (
                    <button
                      key={`${entry.title}-${entry.role}`}
                      type="button"
                      onMouseEnter={() => setHoveredEntry(entry)}
                      onFocus={() => setHoveredEntry(entry)}
                      onClick={() => onSelectWork(linkedWork)}
                      className="group grid w-full grid-cols-1 gap-2 py-5 text-left transition-colors duration-100 hover:bg-paper-warm/70 md:-mx-3 md:w-[calc(100%+1.5rem)] md:grid-cols-12 md:items-baseline md:gap-4 md:px-3"
                    >
                      <span className="tnum text-[13px] text-ink-faint md:col-span-2">
                        {entry.year}
                      </span>

                      <span className="flex items-baseline justify-between gap-2 md:col-span-4 md:justify-start">
                        <span className="font-display text-2xl font-bold tracking-[-0.025em] text-ink transition-colors duration-100 group-hover:text-oxide">
                          {entry.title}
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1 text-[12px] font-medium text-ink-faint transition-colors duration-100 group-hover:text-oxide">
                          <span className="md:hidden">Dossier</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </span>

                      <span className="text-[13.5px] font-medium text-ink-muted md:col-span-3">
                        {entry.role}
                      </span>

                      <span className="text-[13px] text-ink-faint md:col-span-3 md:text-right">
                        {entry.notes}
                      </span>
                    </button>
                  )
                }

                return (
                  <div
                    key={`${entry.title}-${entry.role}`}
                    onMouseEnter={() => setHoveredEntry(entry)}
                    className="grid grid-cols-1 gap-2 py-5 md:grid-cols-12 md:items-baseline md:gap-4"
                  >
                    <div className="tnum text-[13px] text-ink-faint md:col-span-2">
                      {entry.year}
                    </div>

                    <div className="md:col-span-4">
                      <span className="font-display text-2xl font-bold tracking-[-0.025em] text-ink">
                        {entry.title}
                      </span>
                    </div>

                    <div className="text-[13.5px] font-medium text-ink-muted md:col-span-3">
                      {entry.role}
                    </div>

                    <div className="text-[13px] text-ink-faint md:col-span-3 md:text-right">
                      {entry.notes}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-24">
              {activeWorkPreview ? (
                <>
                  <div className="flex items-center justify-between pb-2.5 rule-b text-[12px] font-medium text-ink-faint">
                    <span>Selected Frame</span>
                    <span className="tnum">{activeWorkPreview.aspectRatio}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectWork(activeWorkPreview)}
                    className="group mt-4 block w-full text-left"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-screening">
                      {SELECTED_WORKS.map((work) => (
                        <img
                          key={work.id}
                          src={work.still}
                          alt={work.title}
                          loading="eager"
                          decoding="async"
                          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-100 ${
                            work.id === activeWorkPreview.id
                              ? 'opacity-100'
                              : 'opacity-0'
                          }`}
                        />
                      ))}
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold tracking-[-0.02em] text-ink group-hover:text-oxide">
                      {activeWorkPreview.title}
                    </h3>
                    <p className="mt-1 text-[13px] leading-[1.55] text-ink-muted">
                      {activeWorkPreview.logline}
                    </p>
                  </button>
                </>
              ) : (
                hoveredEntry && (
                  <>
                    <div className="flex items-center justify-between pb-2.5 rule-b text-[12px] font-medium text-ink-faint">
                      <span>Archive Credit</span>
                      <span className="tnum">{hoveredEntry.year}</span>
                    </div>
                    <div className="mt-4 border border-ink/15 bg-paper-warm/60 p-5">
                      <span className="text-[12px] font-medium text-ink-faint">
                        {hoveredEntry.format}
                      </span>
                      <h3 className="mt-1.5 font-display text-xl font-bold tracking-[-0.02em] text-ink">
                        {hoveredEntry.title}
                      </h3>
                      <p className="mt-2 text-[13px] font-medium text-ink-muted">
                        {hoveredEntry.role}
                      </p>
                      <p className="mt-2 text-[13px] leading-[1.55] text-ink-faint">
                        {hoveredEntry.notes}
                      </p>
                    </div>
                  </>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
