import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react'
import { PROFILE } from '../data/works'
import { EXPO_EASE, CinemaPlate, RevealLine } from './MotionPrimitives'

interface PracticeAndContactProps {
  onOpenReel: () => void
}

const RECOGNITION_LIST = [
  { label: 'Academy Awards', detail: 'Nominee, Best Documentary Feature', film: 'All That Breathes' },
  { label: 'Cannes Film Festival', detail: 'L’Œil d’or Winner', film: 'All That Breathes' },
  { label: 'Sundance Film Festival', detail: 'World Cinema Grand Jury Prize', film: 'All That Breathes' },
  { label: 'BAFTA & DGA Awards', detail: 'Documentary Nominee', film: 'All That Breathes' },
  { label: 'Catapult Film Fund', detail: 'Documentary Grant Recipient', film: 'I Dream of Villainy' },
  { label: 'NFDC WAVES Film Bazaar', detail: 'Official Selection', film: 'Tyres Will Be Deflated' },
  { label: 'Visions du Réel', detail: 'Documentary Lab Selection', film: 'I Dream of Sea' },
  { label: 'DOK Leipzig', detail: 'Official Selection', film: 'Cities of Sleep' },
]

const INQUIRY_TYPES = [
  'Private Screener Request',
  'Directing / DP Commission',
  'Festival & Press',
  'Co-Production',
] as const

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

export function PracticeAndContact({ onOpenReel }: PracticeAndContactProps) {
  const [copied, setCopied] = useState(false)
  const [inquiryOpen, setInquiryOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [inquiryType, setInquiryType] = useState<string>(INQUIRY_TYPES[0])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  const validate = (): FormErrors => {
    const next: FormErrors = {}
    if (!name.trim()) next.name = 'Enter your name or studio.'
    if (!email.trim()) {
      next.email = 'Enter an email address so we can reply.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Enter a valid email address (for example, name@studio.com).'
    }
    if (inquiryType === 'Private Screener Request' && !message.trim()) {
      next.message = 'Include which film screener or festival dates you are requesting.'
    }
    return next
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const nextErrors = validate()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    setErrors({})
    setSubmitted(true)
  }

  return (
    <>
      <section
        id="practice"
        className="scroll-mt-20 py-20 md:py-28 rule-strong-t bg-paper-warm/45"
      >
        <div className="mx-auto max-w-[1440px] px-6 md:px-14">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="max-w-[460px]">
                <CinemaPlate
                  src={PROFILE.portrait}
                  alt="Rohan Ranganathan — Director, Writer and Cinematographer"
                  aspectClass="aspect-square"
                />
                <div className="mt-3 flex items-center justify-between text-[12px] text-ink-faint">
                  <span>{PROFILE.name}</span>
                  <span>{PROFILE.bases}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <h2 className="font-display text-[clamp(2.2rem,4.4vw,3.6rem)] font-bold leading-[0.98] tracking-[-0.035em] text-ink">
                <RevealLine>Documentary &amp; Fiction Practice</RevealLine>
              </h2>

              <div className="mt-8 max-w-[65ch] space-y-5 text-[16px] leading-[1.72] text-ink-muted">
                {PROFILE.bioParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="awards" className="scroll-mt-20 py-20 md:py-28 rule-strong-t">
        <div className="mx-auto max-w-[1440px] px-6 md:px-14">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <h2 className="font-display text-[clamp(2.2rem,4.4vw,3.6rem)] font-bold leading-[0.98] tracking-[-0.035em] text-ink">
                <RevealLine>Awards, Labs &amp; Recognition</RevealLine>
              </h2>
              <p className="mt-4 max-w-sm text-[15.5px] leading-[1.6] text-ink-muted">
                Selected grants, labs, and festival honours across directed and
                associated works.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="hidden grid-cols-12 gap-4 pb-3 rule-b text-[12px] font-medium text-ink-faint sm:grid">
                <div className="col-span-4">Institution / Festival</div>
                <div className="col-span-5">Recognition</div>
                <div className="col-span-3 text-right">Project</div>
              </div>

              <dl className="divide-y divide-ink/15 border-b border-ink/15 text-[14.5px]">
                {RECOGNITION_LIST.map((item) => (
                  <div
                    key={item.label}
                    className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                  >
                    <dt className="font-semibold text-ink sm:col-span-4">
                      {item.label}
                    </dt>
                    <dd className="text-ink-muted sm:col-span-5">
                      {item.detail}
                    </dd>
                    <dd className="text-[13px] font-medium text-ink-faint sm:col-span-3 sm:text-right">
                      {item.film}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-20 py-20 md:py-28 rule-strong-t">
        <div className="mx-auto max-w-[1440px] px-6 md:px-14">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <h2 className="font-display text-[clamp(2.6rem,5.5vw,5rem)] font-bold leading-[1.02] tracking-[-0.04em] text-ink">
                <RevealLine>Screeners &amp; Inquiries</RevealLine>
              </h2>
              <p className="mt-4 max-w-lg text-[15.5px] leading-[1.6] text-ink-muted">
                {PROFILE.representationNote}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                aria-expanded={inquiryOpen}
                onClick={() => {
                  setInquiryOpen((prev) => !prev)
                  setSubmitted(false)
                  setErrors({})
                }}
                className="inline-flex min-h-[44px] items-center bg-ink px-6 py-3 text-[13px] font-semibold text-paper transition-colors hover:bg-oxide"
              >
                {inquiryOpen ? 'Close Inquiry Form' : 'Request Private Screener'}
              </button>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex min-h-[44px] items-center gap-2 border border-ink/25 px-5 py-3 text-[13px] font-medium text-ink transition-colors hover:border-ink"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-oxide" />
                    Copied Address
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Email
                  </>
                )}
              </button>
              <span className="sr-only" aria-live="polite">
                {copied ? 'Email address copied to clipboard.' : ''}
              </span>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-baseline justify-between gap-6 pb-8 rule-b">
            <a
              href={`mailto:${PROFILE.email}`}
              className="max-w-full break-all font-display text-[clamp(1.12rem,3vw,2.75rem)] font-bold tracking-[-0.03em] text-ink transition-colors hover:text-oxide sm:break-normal"
            >
              {PROFILE.email}
            </a>

            <div className="flex items-center gap-8 text-[13.5px] font-medium text-ink-muted">
              <a
                href={PROFILE.imdbUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1 transition-colors hover:text-ink"
              >
                IMDb <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={onOpenReel}
                className="inline-flex min-h-[44px] items-center gap-1 transition-colors hover:text-ink"
              >
                Frame Reel <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <AnimatePresence>
            {inquiryOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: EXPO_EASE }}
                className="overflow-hidden"
              >
                <div className="mt-12 border-t border-ink/15 pt-10">
                  <div aria-live="polite">
                    {submitted && (
                      <div className="py-6">
                        <h3 className="inline-flex items-center gap-2.5 font-display text-3xl font-bold tracking-tight text-ink">
                          <Check className="h-6 w-6 text-oxide" />
                          Inquiry received for {name}.
                        </h3>
                        <p className="mt-2 max-w-lg text-[15px] text-ink-muted">
                          Your {inquiryType.toLowerCase()} note has been recorded
                          for {PROFILE.name}.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setSubmitted(false)
                            setMessage('')
                            setErrors({})
                          }}
                          className="mt-5 inline-flex min-h-[44px] items-center border-b border-ink py-2 text-[13px] font-semibold text-ink hover:border-oxide hover:text-oxide"
                        >
                          Send another inquiry
                        </button>
                      </div>
                    )}
                  </div>

                  {!submitted && (
                    <form
                      noValidate
                      onSubmit={handleSubmit}
                      className="max-w-3xl space-y-8"
                    >
                      <div
                        role="group"
                        aria-label="Inquiry category"
                        className="flex flex-wrap gap-x-6 gap-y-2 border-b border-ink/15 pb-1"
                      >
                        {INQUIRY_TYPES.map((type) => {
                          const active = inquiryType === type
                          return (
                            <button
                              key={type}
                              type="button"
                              aria-pressed={active}
                              onClick={() => {
                                setInquiryType(type)
                                setErrors((prev) => ({ ...prev, message: undefined }))
                              }}
                              className={`inline-flex min-h-[44px] items-center border-b-2 pb-2 text-[13px] font-medium transition-colors ${
                                active
                                  ? 'border-oxide text-ink'
                                  : 'border-transparent text-ink-faint hover:text-ink'
                              }`}
                            >
                              {type}
                            </button>
                          )
                        })}
                      </div>

                      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block text-[12px] font-medium text-ink-faint"
                          >
                            Name
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            value={name}
                            aria-invalid={Boolean(errors.name)}
                            aria-describedby={
                              errors.name ? 'contact-name-error' : undefined
                            }
                            onChange={(e) => {
                              setName(e.target.value)
                              if (errors.name) {
                                setErrors((prev) => ({ ...prev, name: undefined }))
                              }
                            }}
                            placeholder="Your name or studio"
                            className="mt-2 min-h-[44px] w-full border-b border-ink/30 bg-transparent pb-2 text-[15px] text-ink placeholder:text-ink-faint focus:border-ink focus:outline-none"
                          />
                          {errors.name && (
                            <p
                              id="contact-name-error"
                              role="alert"
                              className="mt-1.5 text-[12.5px] font-medium text-oxide"
                            >
                              {errors.name}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block text-[12px] font-medium text-ink-faint"
                          >
                            Email
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            value={email}
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={
                              errors.email ? 'contact-email-error' : undefined
                            }
                            onChange={(e) => {
                              setEmail(e.target.value)
                              if (errors.email) {
                                setErrors((prev) => ({ ...prev, email: undefined }))
                              }
                            }}
                            placeholder="name@studio.com"
                            className="mt-2 min-h-[44px] w-full border-b border-ink/30 bg-transparent pb-2 text-[15px] text-ink placeholder:text-ink-faint focus:border-ink focus:outline-none"
                          />
                          {errors.email && (
                            <p
                              id="contact-email-error"
                              role="alert"
                              className="mt-1.5 text-[12.5px] font-medium text-oxide"
                            >
                              {errors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block text-[12px] font-medium text-ink-faint"
                        >
                          Message
                        </label>
                        <textarea
                          id="contact-message"
                          rows={3}
                          value={message}
                          aria-invalid={Boolean(errors.message)}
                          aria-describedby={
                            errors.message ? 'contact-message-error' : undefined
                          }
                          onChange={(e) => {
                            setMessage(e.target.value)
                            if (errors.message) {
                              setErrors((prev) => ({ ...prev, message: undefined }))
                            }
                          }}
                          placeholder="Share screening dates, project brief, or festival details…"
                          className="mt-2 w-full resize-none border-b border-ink/30 bg-transparent pb-2.5 text-[15px] text-ink placeholder:text-ink-faint focus:border-ink focus:outline-none"
                        />
                        {errors.message && (
                          <p
                            id="contact-message-error"
                            role="alert"
                            className="mt-1.5 text-[12.5px] font-medium text-oxide"
                          >
                            {errors.message}
                          </p>
                        )}
                      </div>

                      <div>
                        <button
                          type="submit"
                          className="inline-flex min-h-[44px] items-center gap-2 bg-ink px-6 py-3 text-[13px] font-semibold text-paper transition-colors hover:bg-oxide"
                        >
                          Send Inquiry
                          <Send className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  )
}
