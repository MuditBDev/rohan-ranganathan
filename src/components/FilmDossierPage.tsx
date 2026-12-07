import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check, Pause, Play, Send } from 'lucide-react'
import { SELECTED_WORKS, type FilmWork } from '../data/works'
import { EXPO_EASE } from './MotionPrimitives'

interface FilmDossierPageProps {
  work: FilmWork
  onBack: () => void
  onSelectWork: (work: FilmWork) => void
}

interface ScreenerErrors {
  name?: string
  email?: string
  org?: string
}

export function FilmDossierPage({
  work,
  onBack,
  onSelectWork,
}: FilmDossierPageProps) {
  const reduced = useReducedMotion()
  const [letterbox, setLetterbox] = useState(false)
  const [playingPreview, setPlayingPreview] = useState(false)
  const [seconds, setSeconds] = useState(0)

  const [screenerOpen, setScreenerOpen] = useState(false)
  const [screenerSent, setScreenerSent] = useState(false)
  const [requesterName, setRequesterName] = useState('')
  const [requesterEmail, setRequesterEmail] = useState('')
  const [requesterOrg, setRequesterOrg] = useState('')
  const [errors, setErrors] = useState<ScreenerErrors>({})

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    setLetterbox(false)
    setScreenerOpen(false)
    setScreenerSent(false)
    setPlayingPreview(false)
    setSeconds(0)
    setErrors({})
  }, [work.id])

  useEffect(() => {
    if (!playingPreview || reduced) return
    const timer = window.setInterval(() => {
      setSeconds((s) => (s + 1) % 36)
    }, 1000)
    return () => window.clearInterval(timer)
  }, [playingPreview, reduced])

  const currentIdx = SELECTED_WORKS.findIndex((item) => item.id === work.id)
  const prevWork =
    SELECTED_WORKS[
      (currentIdx - 1 + SELECTED_WORKS.length) % SELECTED_WORKS.length
    ]
  const nextWork = SELECTED_WORKS[(currentIdx + 1) % SELECTED_WORKS.length]

  const isScopeFilm = work.aspectRatio === '2.39 : 1'
  const formattedTimecode = `00:00:${String(seconds).padStart(2, '0')}:12`

  const handleScreenerSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const nextErrors: ScreenerErrors = {}
    if (!requesterName.trim()) nextErrors.name = 'Enter your name.'
    if (!requesterEmail.trim()) {
      nextErrors.email = 'Enter an email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(requesterEmail.trim())) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (!requesterOrg.trim()) {
      nextErrors.org = 'Enter your festival, publication, or studio.'
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    setErrors({})
    setScreenerSent(true)
  }

  return (
    <div className="min-h-screen bg-screening text-paper">
      {/* Opaque Sticky Screening Room Masthead */}
      <header className="sticky top-0 z-40 border-b border-paper/15 bg-screening">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-3 md:px-14">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[44px] items-center gap-2.5 pr-2 text-[13px] font-medium text-paper/85 transition-colors hover:text-paper focus-visible:outline-brass"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Index</span>
          </button>

          <div className="hidden items-center gap-2.5 text-[13px] font-medium text-paper/70 md:flex">
            <span className="text-paper/90">{work.title}</span>
            <span>·</span>
            <span className="tnum">{work.year}</span>
          </div>

          <button
            type="button"
            onClick={() => {
              setScreenerOpen(true)
              const formEl = document.getElementById('dossier-screener')
              if (formEl) {
                formEl.scrollIntoView({ behavior: 'smooth', block: 'center' })
              }
            }}
            className="inline-flex min-h-[44px] items-center bg-paper px-4 py-2 text-[12px] font-semibold text-ink transition-colors hover:bg-brass hover:text-ink focus-visible:outline-brass"
          >
            Request Screener
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-6 py-12 md:px-14 md:py-16">
        <div className="grid grid-cols-1 gap-8 border-b border-paper/15 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-[13px] font-medium text-brass">
              {work.role} · {work.year} · {work.status}
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.8rem,6.4vw,5.8rem)] font-bold leading-[0.96] tracking-[-0.04em] text-paper">
              {work.title}
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-[15.5px] leading-[1.6] text-paper/80">
              {work.logline}
            </p>
          </div>
        </div>

        {/* Full-Width Lookbook Screening Frame */}
        <section className="mt-10">
          <div
            style={{ viewTransitionName: `film-plate-${work.id}` }}
            className="relative aspect-[16/9] w-full overflow-hidden bg-black"
          >
            <motion.img
              src={work.still}
              alt={`${work.title} — ${work.stillCaption}`}
              animate={
                playingPreview && !reduced
                  ? { scale: [1, 1.07], x: ['0%', '-1.5%'] }
                  : { scale: 1, x: '0%' }
              }
              transition={
                playingPreview && !reduced
                  ? {
                      duration: 14,
                      repeat: Infinity,
                      repeatType: 'reverse',
                      ease: 'linear',
                    }
                  : { duration: 0.5, ease: EXPO_EASE }
              }
              className="h-full w-full object-cover"
            />

            {isScopeFilm && (
              <>
                <div
                  className={`pointer-events-none absolute inset-x-0 top-0 bg-black transition-all duration-500 ${
                    letterbox ? 'h-[12.5%]' : 'h-0'
                  }`}
                />
                <div
                  className={`pointer-events-none absolute inset-x-0 bottom-0 bg-black transition-all duration-500 ${
                    letterbox ? 'h-[12.5%]' : 'h-0'
                  }`}
                />
              </>
            )}
          </div>

          {/* Screening Control Strip */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-b border-paper/15 pb-4">
            <div className="flex flex-wrap items-center gap-3">
              {!reduced && (
                <button
                  type="button"
                  aria-pressed={playingPreview}
                  onClick={() => setPlayingPreview((p) => !p)}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-paper/30 px-4 py-2 text-[12px] font-medium text-paper transition-colors hover:border-paper hover:bg-paper hover:text-ink focus-visible:outline-brass"
                >
                  {playingPreview ? (
                    <>
                      <Pause className="h-3 w-3" /> Pause Frame Study
                    </>
                  ) : (
                    <>
                      <Play className="h-3 w-3 fill-current" /> Play Frame Study
                    </>
                  )}
                </button>
              )}

              {isScopeFilm ? (
                <button
                  type="button"
                  aria-pressed={letterbox}
                  onClick={() => setLetterbox((l) => !l)}
                  className={`inline-flex min-h-[44px] items-center border px-4 py-2 text-[12px] font-medium transition-colors focus-visible:outline-brass ${
                    letterbox
                      ? 'border-brass bg-brass/20 text-brass'
                      : 'border-paper/25 text-paper/75 hover:border-paper/50 hover:text-paper'
                  }`}
                >
                  {letterbox ? '2.39 : 1 Scope Matte On' : 'Preview 2.39 : 1 Matte'}
                </button>
              ) : (
                <span className="inline-flex min-h-[44px] items-center border border-paper/15 px-4 py-2 text-[12px] text-paper/70">
                  Native Aspect · {work.aspectRatio}
                </span>
              )}
            </div>

            <div className="flex items-center gap-3 text-[12px] text-paper/70">
              {playingPreview && !reduced && (
                <>
                  <span className="tnum">{formattedTimecode}</span>
                  <span>·</span>
                </>
              )}
              <span>{work.stillCaption}</span>
            </div>
          </div>
        </section>

        {/* 12-Column Editorial Breakdown */}
        <section className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-7">
            <div>
              <h2 className="text-[12px] font-medium text-paper/70">
                Synopsis
              </h2>
              <p className="mt-3 max-w-[65ch] text-[18px] leading-[1.7] text-paper/90">
                {work.synopsis}
              </p>
            </div>

            <div className="border-t border-paper/15 pt-8">
              <h2 className="text-[12px] font-medium text-brass">
                Director’s &amp; Visual Note
              </h2>
              <p className="mt-3 max-w-[65ch] text-[16px] leading-[1.7] text-paper/80">
                {work.directorNote}
              </p>
              <p className="mt-3 max-w-[65ch] text-[15px] leading-[1.65] text-paper/70">
                {work.frameNote}
              </p>
            </div>

            <div className="border-t border-paper/15 pt-8">
              <h2 className="text-[12px] font-medium text-paper/70">
                Scene &amp; Treatment Excerpt
              </h2>
              <blockquote className="mt-4 max-w-[60ch] border-l border-brass/60 pl-6 text-[17px] leading-[1.7] text-paper/85">
                “{work.treatmentExcerpt}”
              </blockquote>
            </div>
          </div>

          <div className="space-y-10 lg:col-span-5 lg:border-l lg:border-paper/15 lg:pl-12">
            <div>
              <h2 className="text-[12px] font-medium text-paper/70">
                Production Specifications
              </h2>
              <dl className="mt-4 divide-y divide-paper/15 border-t border-b border-paper/15 text-[14px]">
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-paper/70">Format</dt>
                  <dd className="text-right text-paper/90">{work.format}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-paper/70">Aspect Ratio</dt>
                  <dd className="tnum text-right text-paper/90">
                    {work.aspectRatio}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-paper/70">Location</dt>
                  <dd className="text-right text-paper/90">{work.location}</dd>
                </div>
                {work.collaborators.map((c) => (
                  <div key={c.label} className="flex justify-between gap-4 py-3">
                    <dt className="text-paper/70">{c.label}</dt>
                    <dd className="text-right text-paper/90">{c.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {work.accolades.length > 0 && (
              <div>
                <h2 className="text-[12px] font-medium text-paper/70">
                  Festivals, Grants &amp; Selection
                </h2>
                <ul className="mt-4 divide-y divide-paper/15 border-t border-b border-paper/15 text-[14px] text-paper/85">
                  {work.accolades.map((acc) => (
                    <li key={acc} className="py-3">
                      {acc}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div
              id="dossier-screener"
              className="border border-paper/15 bg-screening-elevated p-6"
            >
              <h2 className="font-display text-2xl font-bold tracking-tight text-paper">
                Private Screener Request
              </h2>
              <p className="mt-1 text-[13px] font-medium text-brass">
                {work.title}
              </p>

              <div aria-live="polite">
                {screenerSent && (
                  <div className="mt-4 border-t border-paper/15 pt-4">
                    <p className="inline-flex items-center gap-2 text-sm font-medium text-paper">
                      <Check className="h-4 w-4 text-brass" />
                      Screener request received for {requesterName}.
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-paper/70">
                      Your request for “{work.title}” has been logged for review.
                    </p>
                  </div>
                )}
              </div>

              {!screenerSent && screenerOpen && (
                <form
                  noValidate
                  onSubmit={handleScreenerSubmit}
                  className="mt-4 space-y-4"
                >
                  <div>
                    <label htmlFor="dossier-name" className="sr-only">
                      Your name
                    </label>
                    <input
                      id="dossier-name"
                      type="text"
                      value={requesterName}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={
                        errors.name ? 'dossier-name-error' : undefined
                      }
                      onChange={(e) => {
                        setRequesterName(e.target.value)
                        if (errors.name) setErrors((p) => ({ ...p, name: undefined }))
                      }}
                      placeholder="Your name"
                      className="min-h-[44px] w-full border-b border-paper/30 bg-transparent py-2 text-sm text-paper placeholder:text-paper/55 focus:border-paper focus:outline-none"
                    />
                    {errors.name && (
                      <p
                        id="dossier-name-error"
                        role="alert"
                        className="mt-1 text-xs font-medium text-brass"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="dossier-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="dossier-email"
                      type="email"
                      value={requesterEmail}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? 'dossier-email-error' : undefined
                      }
                      onChange={(e) => {
                        setRequesterEmail(e.target.value)
                        if (errors.email) {
                          setErrors((p) => ({ ...p, email: undefined }))
                        }
                      }}
                      placeholder="Email address"
                      className="min-h-[44px] w-full border-b border-paper/30 bg-transparent py-2 text-sm text-paper placeholder:text-paper/55 focus:border-paper focus:outline-none"
                    />
                    {errors.email && (
                      <p
                        id="dossier-email-error"
                        role="alert"
                        className="mt-1 text-xs font-medium text-brass"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="dossier-org" className="sr-only">
                      Festival, publication, or studio
                    </label>
                    <input
                      id="dossier-org"
                      type="text"
                      value={requesterOrg}
                      aria-invalid={Boolean(errors.org)}
                      aria-describedby={
                        errors.org ? 'dossier-org-error' : undefined
                      }
                      onChange={(e) => {
                        setRequesterOrg(e.target.value)
                        if (errors.org) setErrors((p) => ({ ...p, org: undefined }))
                      }}
                      placeholder="Festival, publication, or studio"
                      className="min-h-[44px] w-full border-b border-paper/30 bg-transparent py-2 text-sm text-paper placeholder:text-paper/55 focus:border-paper focus:outline-none"
                    />
                    {errors.org && (
                      <p
                        id="dossier-org-error"
                        role="alert"
                        className="mt-1 text-xs font-medium text-brass"
                      >
                        {errors.org}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 bg-paper py-3 text-[13px] font-semibold text-ink transition-colors hover:bg-brass hover:text-ink focus-visible:outline-brass"
                  >
                    Send Screener Request
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </form>
              )}

              {!screenerSent && !screenerOpen && (
                <div className="mt-4">
                  <p className="text-[13.5px] leading-relaxed text-paper/75">
                    Press, festival programmers, and co-production partners may
                    request a password-protected screener or lookbook.
                  </p>
                  <button
                    type="button"
                    onClick={() => setScreenerOpen(true)}
                    className="mt-5 min-h-[44px] w-full bg-paper py-3 text-[13px] font-semibold text-ink transition-colors hover:bg-brass hover:text-ink focus-visible:outline-brass"
                  >
                    Open Request Form
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Bottom Prev / Next Work Switcher */}
        <footer className="mt-20 flex flex-col justify-between gap-6 border-t border-paper/15 pt-8 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={() => onSelectWork(prevWork)}
            className="group flex min-h-[44px] items-center gap-4 text-left focus-visible:outline-brass"
          >
            <ArrowLeft className="h-4 w-4 text-paper/70 transition-transform group-hover:-translate-x-1 group-hover:text-paper" />
            <div>
              <span className="block text-[12px] text-paper/70">
                Previous Film
              </span>
              <span className="font-display text-2xl font-bold tracking-tight text-paper transition-colors group-hover:text-brass">
                {prevWork.title}
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onSelectWork(nextWork)}
            className="group flex min-h-[44px] items-center justify-end gap-4 text-right focus-visible:outline-brass"
          >
            <div>
              <span className="block text-[12px] text-paper/70">
                Next Film
              </span>
              <span className="font-display text-2xl font-bold tracking-tight text-paper transition-colors group-hover:text-brass">
                {nextWork.title}
              </span>
            </div>
            <ArrowRight className="h-4 w-4 text-paper/70 transition-transform group-hover:translate-x-1 group-hover:text-paper" />
          </button>
        </footer>
      </main>
    </div>
  )
}
