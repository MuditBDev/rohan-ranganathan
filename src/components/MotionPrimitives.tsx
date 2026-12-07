import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'

export const EXPO_EASE = [0.16, 1, 0.3, 1] as const

interface RevealLineProps {
  children: React.ReactNode
  delay?: number
  className?: string
  immediate?: boolean
}

export function RevealLine({
  children,
  delay = 0,
  className = '',
  immediate = false,
}: RevealLineProps) {
  const reduced = useReducedMotion()

  return (
    <span
      className={`block ${
        immediate ? 'overflow-hidden pb-[0.14em] -mb-[0.1em]' : ''
      } ${className}`}
    >
      <motion.span
        className="block"
        initial={
          reduced
            ? { y: '0%', opacity: 1 }
            : immediate
              ? { y: '100%' }
              : { y: 12, opacity: 0.85 }
        }
        animate={immediate ? { y: '0%' } : undefined}
        whileInView={immediate ? undefined : { y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0 }}
        transition={
          reduced ? { duration: 0 } : { duration: 0.55, delay, ease: EXPO_EASE }
        }
      >
        {children}
      </motion.span>
    </span>
  )
}

interface CinemaPlateProps {
  src: string
  alt: string
  aspectClass?: string
  className?: string
  transitionName?: string
}

export function CinemaPlate({
  src,
  alt,
  aspectClass = 'aspect-[16/10]',
  className = '',
  transitionName,
}: CinemaPlateProps) {
  return (
    <div
      style={transitionName ? { viewTransitionName: transitionName } : undefined}
      className={`relative overflow-hidden bg-paper-warm ${aspectClass} ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
      />
    </div>
  )
}

export function ScrollProgressRule() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 34,
    restDelta: 0.001,
  })

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-ink"
    />
  )
}
