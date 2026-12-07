import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { ArrowLeft } from 'lucide-react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { SelectedWorks } from './components/SelectedWorks'
import { FilmographyIndex, type IndexFilter } from './components/FilmographyIndex'
import { PracticeAndContact } from './components/PracticeAndContact'
import { FilmDossierPage } from './components/FilmDossierPage'
import { ReelModal } from './components/ReelModal'
import { ScrollProgressRule } from './components/MotionPrimitives'
import { PROFILE, SELECTED_WORKS, type FilmWork } from './data/works'

type RouteState =
  | { kind: 'home' }
  | { kind: 'film'; work: FilmWork }
  | { kind: 'not-found'; slug: string }

function resolveRouteFromHash(): RouteState {
  if (typeof window === 'undefined') return { kind: 'home' }
  const hash = window.location.hash
  if (!hash || hash === '#' || hash === '#/') return { kind: 'home' }
  const match = hash.match(/^#\/film\/([a-z0-9-]+)$/i)
  if (!match) return { kind: 'home' }
  const found = SELECTED_WORKS.find((w) => w.id === match[1])
  return found
    ? { kind: 'film', work: found }
    : { kind: 'not-found', slug: match[1] }
}

function runWithViewTransition(update: () => void, onAfter?: () => void) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => {
      ready: Promise<void>
      finished: Promise<void>
    }
  }
  if (!reduced && typeof doc.startViewTransition === 'function') {
    const transition = doc.startViewTransition(() => {
      flushSync(update)
    })
    if (onAfter) {
      transition.finished.then(onAfter).catch(() => {})
    }
  } else {
    update()
    onAfter?.()
  }
}

export function App() {
  const [route, setRoute] = useState<RouteState>(resolveRouteFromHash)
  const [reelOpen, setReelOpen] = useState(false)
  const [indexFilter, setIndexFilter] = useState<IndexFilter>('All')
  const savedScrollYRef = useRef<number>(0)
  const shouldRestoreScrollRef = useRef<boolean>(false)

  useLayoutEffect(() => {
    if (route.kind === 'home' && shouldRestoreScrollRef.current) {
      shouldRestoreScrollRef.current = false
      window.scrollTo({
        top: savedScrollYRef.current,
        behavior: 'instant' as ScrollBehavior,
      })
    }
  }, [route.kind])

  useEffect(() => {
    const onPopState = () => {
      const next = resolveRouteFromHash()
      if (next.kind === 'home') {
        shouldRestoreScrollRef.current = true
      }
      runWithViewTransition(
        () => {
          setRoute(next)
        },
        next.kind === 'home'
          ? () =>
              window.scrollTo({
                top: savedScrollYRef.current,
                behavior: 'instant' as ScrollBehavior,
              })
          : undefined,
      )
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const openFilmDossier = useCallback(
    (work: FilmWork) => {
      if (route.kind === 'home') {
        savedScrollYRef.current = window.scrollY
      }
      runWithViewTransition(() => {
        window.history.pushState(null, '', `#/film/${work.id}`)
        setRoute({ kind: 'film', work })
      })
    },
    [route.kind],
  )

  const closeFilmDossier = useCallback(() => {
    shouldRestoreScrollRef.current = true
    runWithViewTransition(
      () => {
        if (window.location.hash.startsWith('#/film/')) {
          window.history.pushState(null, '', window.location.pathname)
        }
        setRoute({ kind: 'home' })
      },
      () => {
        window.scrollTo({
          top: savedScrollYRef.current,
          behavior: 'instant' as ScrollBehavior,
        })
      },
    )
  }, [])

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    const top = Math.max(
      0,
      el.getBoundingClientRect().top + window.scrollY - 72,
    )
    window.scrollTo({ top, behavior: 'smooth' })
  }

  const isHome = route.kind === 'home'

  return (
    <>
      <ScrollProgressRule />

      {/* Keep Home mounted cleanly (hidden when in Dossier) so scroll/filter/form state persists */}
      <div
        aria-hidden={!isHome}
        className={isHome ? 'relative min-h-screen bg-paper text-ink' : 'hidden'}
      >
        <Navbar
          onOpenReel={() => setReelOpen(true)}
          onNavigate={scrollToSection}
        />

        <main>
          <Hero
            onOpenReel={() => setReelOpen(true)}
            onExploreWorks={() => scrollToSection('works')}
          />
          <SelectedWorks
            onSelectWork={openFilmDossier}
            isTransitioning={!isHome}
          />
          <FilmographyIndex
            activeFilter={indexFilter}
            onFilterChange={setIndexFilter}
            onSelectWork={openFilmDossier}
          />
          <PracticeAndContact onOpenReel={() => setReelOpen(true)} />
        </main>

        <footer className="rule-strong-t py-10">
          <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-4 px-6 text-[13px] text-ink-faint md:flex-row md:items-center md:px-14">
            <span>© 2026 {PROFILE.name}</span>
            <span className="tnum">
              {PROFILE.bases} · IMDb {PROFILE.imdbId}
            </span>
          </div>
        </footer>

        <ReelModal open={reelOpen} onClose={() => setReelOpen(false)} />
      </div>

      {route.kind === 'film' && (
        <FilmDossierPage
          work={route.work}
          onBack={closeFilmDossier}
          onSelectWork={openFilmDossier}
        />
      )}

      {route.kind === 'not-found' && (
        <div className="flex min-h-screen flex-col items-start justify-center bg-screening px-6 text-paper md:px-14">
          <p className="text-[13px] font-medium text-brass">Archive Route</p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight md:text-5xl">
            Film dossier not found
          </h1>
          <p className="mt-3 max-w-md text-[15px] text-paper/75">
            No film record matches “{route.slug}”. Return to the main archive to
            browse directed works and collaborations.
          </p>
          <button
            type="button"
            onClick={closeFilmDossier}
            className="mt-8 inline-flex min-h-[44px] items-center gap-2 bg-paper px-5 py-3 text-[13px] font-semibold text-ink transition-colors hover:bg-brass hover:text-paper"
          >
            <ArrowLeft className="h-4 w-4" />
            Return to Index
          </button>
        </div>
      )}
    </>
  )
}

export default App
