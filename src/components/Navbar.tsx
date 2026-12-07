import { useEffect, useState } from 'react'
import { Menu, Play, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { PROFILE } from '../data/works'
import { EXPO_EASE } from './MotionPrimitives'

interface NavbarProps {
  onOpenReel: () => void
  onNavigate: (id: string) => void
}

const SECTION_LINKS = [
  { label: 'Films', id: 'works' },
  { label: 'Index', id: 'index' },
  { label: 'Biography', id: 'practice' },
  { label: 'Awards', id: 'awards' },
  { label: 'Contact', id: 'contact' },
] as const

export function Navbar({ onOpenReel, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<string>('works')

  useEffect(() => {
    const ids = SECTION_LINKS.map((l) => l.id)
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: 0.01 },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleNav = (id: string) => {
    if (mobileOpen) {
      setMobileOpen(false)
      window.setTimeout(() => {
        onNavigate(id)
      }, 80)
      return
    }
    onNavigate(id)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-paper rule-b">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-2.5 md:px-14">
        <button
          type="button"
          onClick={() => handleNav('top')}
          className="inline-flex min-h-[44px] items-center gap-3 text-left"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center bg-ink font-display text-xs font-extrabold tracking-tighter text-paper">
            {PROFILE.monogram}
          </span>
          <span className="font-display text-[15px] font-semibold tracking-[-0.02em] text-ink">
            {PROFILE.name}
          </span>
        </button>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {SECTION_LINKS.map((link) => {
            const isActive = activeSection === link.id
            return (
              <button
                key={link.id}
                type="button"
                aria-current={isActive ? 'location' : undefined}
                onClick={() => handleNav(link.id)}
                className={`relative inline-flex min-h-[44px] items-center text-[13.5px] font-medium transition-colors ${
                  isActive ? 'text-ink' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute inset-x-0 bottom-2 h-[1.5px] bg-ink" />
                )}
              </button>
            )
          })}
        </nav>

        <div className="hidden items-center md:flex">
          <button
            type="button"
            onClick={onOpenReel}
            className="inline-flex min-h-[44px] items-center gap-2 px-2 text-[13px] font-medium text-ink transition-colors hover:text-oxide"
          >
            <Play className="h-3 w-3 fill-current" />
            <span>Frame Reel</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex h-11 w-11 items-center justify-center border border-ink/20 text-ink md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: EXPO_EASE }}
            className="overflow-hidden border-t border-ink/15 bg-paper px-6 py-5 md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {SECTION_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNav(link.id)}
                  className="flex min-h-[48px] items-center text-left font-display text-2xl font-bold tracking-tight text-ink hover:text-oxide"
                >
                  {link.label}
                </button>
              ))}
              <div className="mt-3 pt-3 rule-t">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    onOpenReel()
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2.5 text-sm font-semibold text-ink hover:text-oxide"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Frame Reel
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
