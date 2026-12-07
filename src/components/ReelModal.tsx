import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Pause, Play, X } from 'lucide-react'
import { SELECTED_WORKS } from '../data/works'
import { EXPO_EASE } from './MotionPrimitives'

interface ReelModalProps {
  open: boolean
  onClose: () => void
}

export function ReelModal({ open, onClose }: ReelModalProps) {
  const reduced = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const [playing, setPlaying] = useState(() => !reduced)

  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (reduced) setPlaying(false)
  }, [reduced])

  useEffect(() => {
    if (!open) return

    previousFocusRef.current = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus()
    }, 20)

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
        return
      }
      if (e.key !== 'Tab' || !dialogRef.current) return
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      )
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = prevOverflow
      previousFocusRef.current?.focus()
    }
  }, [open, onClose])

  useEffect(() => {
    if (!open || !playing || reduced) return
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SELECTED_WORKS.length)
    }, 4500)
    return () => window.clearInterval(timer)
  }, [open, playing, reduced])

  const current = SELECTED_WORKS[activeIndex]

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={reduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-label="Frame reel lookbook"
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-screening/95 p-4 md:p-8"
          onClick={onClose}
        >
          <motion.div
            ref={dialogRef}
            initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: reduced ? 0 : 0.3, ease: EXPO_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl border border-paper/15 bg-screening text-paper shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-paper/15 px-5 py-3 md:px-6">
              <div className="flex items-center gap-3 text-[12px] font-medium text-paper/75">
                <span>Frame Reel</span>
                <span>·</span>
                <span className="text-brass">Selected Stills</span>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[44px] items-center gap-2 px-2 text-[12px] font-medium text-paper/85 hover:text-paper focus-visible:outline-brass"
              >
                Close <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-4 md:p-6">
              <div className="relative overflow-hidden bg-black">
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  {SELECTED_WORKS.map((item, idx) => (
                    <img
                      key={item.id}
                      src={item.still}
                      alt={item.title}
                      loading="eager"
                      decoding="async"
                      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
                        idx === activeIndex ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  ))}
                  <div className="pointer-events-none hidden md:block md:absolute md:inset-0 md:bg-gradient-to-t md:from-black/85 md:via-black/20 md:to-transparent" />
                </div>

                {/* Below image on mobile (<md), overlaid at bottom on desktop (md+) */}
                <div className="flex flex-col gap-4 border-t border-paper/12 bg-screening-elevated p-4 md:absolute md:inset-x-0 md:bottom-0 md:flex-row md:items-end md:justify-between md:border-t-0 md:bg-transparent md:p-6">
                  <div>
                    <span className="tnum text-[12px] font-medium text-brass">
                      0{activeIndex + 1} / 0{SELECTED_WORKS.length} · {current.role}
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-paper md:text-4xl">
                      {current.title}
                    </h3>
                    <p className="mt-1 max-w-xl text-sm text-paper/80">
                      {current.logline}
                    </p>
                  </div>

                  {!reduced && (
                    <button
                      type="button"
                      onClick={() => setPlaying((p) => !p)}
                      className="inline-flex min-h-[44px] w-fit shrink-0 items-center gap-2 border border-paper/35 bg-screening/85 px-4 py-2 text-[12px] font-medium text-paper transition-colors hover:bg-paper hover:text-ink focus-visible:outline-brass"
                    >
                      {playing ? (
                        <>
                          <Pause className="h-3 w-3" /> Pause
                        </>
                      ) : (
                        <>
                          <Play className="h-3 w-3" /> Play
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {SELECTED_WORKS.map((item, idx) => {
                  const isActive = idx === activeIndex
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-current={isActive ? 'true' : undefined}
                      onClick={() => {
                        setActiveIndex(idx)
                        setPlaying(false)
                      }}
                      className={`relative min-h-[44px] overflow-hidden border p-3 text-left transition-colors focus-visible:outline-brass ${
                        isActive
                          ? 'border-brass bg-screening-elevated'
                          : 'border-paper/15 hover:border-paper/35'
                      }`}
                    >
                      <span className="tnum block text-[11px] text-paper/70">
                        0{idx + 1}
                      </span>
                      <span className="mt-0.5 block truncate font-display text-base font-bold tracking-tight text-paper">
                        {item.title}
                      </span>
                      {isActive && playing && !reduced && (
                        <motion.span
                          key={`${activeIndex}-bar`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 4.5, ease: 'linear' }}
                          className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-brass"
                        />
                      )}
                    </button>
                  )
                })}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
