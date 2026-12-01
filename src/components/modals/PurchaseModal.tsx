import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Copy, Loader2 } from 'lucide-react'
import { useModals } from '../../lib/modals'
import { CloseBtn, ModalShell } from './DownloadModal'

const PROMO = 'LAUNCH20'
const DISCOUNT = 0.2

type Step = 'form' | 'loading' | 'success'

function makeLicenseKey() {
  const chunk = () =>
    Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, 'X')
  return `LNSL-${chunk()}-${chunk()}-PRO`
}

export function PurchaseModal() {
  const { modal, closeModal } = useModals()
  const open = modal.type === 'purchase'
  const plan = open ? modal.plan : 'pro'
  const seats = open ? modal.seats : 1
  const basePrice = open ? modal.price : 0

  const [step, setStep] = useState<Step>('form')
  const [email, setEmail] = useState('')
  const [card, setCard] = useState('')
  const [promo, setPromo] = useState('')
  const [promoApplied, setPromoApplied] = useState(false)
  const [promoError, setPromoError] = useState('')
  const [license, setLicense] = useState('')
  const [copied, setCopied] = useState(false)
  const [errors, setErrors] = useState<{ email?: string; card?: string }>({})

  const total = useMemo(() => {
    const t = promoApplied ? basePrice * (1 - DISCOUNT) : basePrice
    return Math.round(t * 100) / 100
  }, [basePrice, promoApplied])

  useEffect(() => {
    if (!open) {
      setStep('form')
      setEmail('')
      setCard('')
      setPromo('')
      setPromoApplied(false)
      setPromoError('')
      setLicense('')
      setCopied(false)
      setErrors({})
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, closeModal])

  const applyPromo = () => {
    if (promo.trim().toUpperCase() === PROMO) {
      setPromoApplied(true)
      setPromoError('')
    } else {
      setPromoApplied(false)
      setPromoError('Promo code not found')
    }
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const next: typeof errors = {}
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = 'Enter a valid email'
    }
    const digits = card.replace(/\s/g, '')
    if (!/^\d{16}$/.test(digits)) {
      next.card = 'Enter a 16-digit card number'
    }
    setErrors(next)
    if (Object.keys(next).length) return

    setStep('loading')
    window.setTimeout(() => {
      setLicense(makeLicenseKey())
      setStep('success')
    }, 1500)
  }

  const formatCard = (raw: string) => {
    const digits = raw.replace(/\D/g, '').slice(0, 16)
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ')
  }

  const copyKey = async () => {
    await navigator.clipboard.writeText(license)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  const title =
    plan === 'team' ? `Team · ${seats} seats` : 'Lensly Pro'

  return (
    <AnimatePresence>
      {open && (
        <ModalShell onClose={closeModal}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-[-0.02em] text-[var(--text-strong)]">
                {step === 'success' ? 'You’re all set' : `Buy ${title}`}
              </h2>
              {step !== 'success' && (
                <p className="mt-1 text-sm text-[var(--text-muted)]">
                  Due today{' '}
                  <span className="font-medium text-[var(--text)]">
                    ${total}
                    {promoApplied && (
                      <span className="ml-2 text-[var(--accent)]">−20%</span>
                    )}
                  </span>
                </p>
              )}
            </div>
            <CloseBtn onClick={closeModal} />
          </div>

          {step === 'form' && (
            <form onSubmit={submit} className="mt-6 space-y-4">
              <Field
                label="Email"
                error={errors.email}
                input={
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@studio.com"
                    className="field-input"
                    autoComplete="email"
                  />
                }
              />
              <Field
                label="Card"
                error={errors.card}
                input={
                  <input
                    type="text"
                    inputMode="numeric"
                    value={card}
                    onChange={(e) => setCard(formatCard(e.target.value))}
                    placeholder="4242 4242 4242 4242"
                    className="field-input"
                    autoComplete="cc-number"
                  />
                }
              />
              <div>
                <label className="mb-1.5 block text-sm text-[var(--text-muted)]">
                  Promo code
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promo}
                    onChange={(e) => {
                      setPromo(e.target.value)
                      setPromoError('')
                    }}
                    placeholder="LAUNCH20"
                    className="field-input flex-1"
                  />
                  <button
                    type="button"
                    onClick={applyPromo}
                    className="shrink-0 rounded-xl border border-[var(--border)] px-4 text-sm font-medium hover:bg-[var(--bg-muted)]"
                  >
                    Apply
                  </button>
                </div>
                {promoError && (
                  <p className="mt-1 text-xs text-[var(--color-danger)]">
                    {promoError}
                  </p>
                )}
                {promoApplied && (
                  <p className="mt-1 text-xs text-[var(--accent)]">
                    20% discount applied
                  </p>
                )}
              </div>

              <button type="submit" className="btn-primary mt-2 w-full py-3">
                Pay ${total}
              </button>
            </form>
          )}

          {step === 'loading' && (
            <div className="flex flex-col items-center gap-3 py-14">
              <Loader2
                size={32}
                className="animate-spin text-[var(--accent)]"
              />
              <p className="text-sm text-[var(--text-muted)]">
                Processing payment…
              </p>
            </div>
          )}

          {step === 'success' && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 space-y-4"
            >
              <div className="flex items-center gap-2 text-[var(--accent)]">
                <Check size={18} />
                <span className="text-sm font-medium">License activated</span>
              </div>
              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-muted)] p-4 text-center">
                <p className="mb-2 text-xs uppercase tracking-wide text-[var(--text-muted)]">
                  Your key
                </p>
                <p className="font-mono text-lg tracking-wider text-[var(--text)]">
                  {license}
                </p>
              </div>
              <button
                type="button"
                onClick={copyKey}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--border)] py-3 text-sm font-medium hover:bg-[var(--bg-muted)]"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </motion.div>
          )}

          <style>{`
            .field-input {
              width: 100%;
              border-radius: 0.75rem;
              border: 1px solid var(--border);
              background: var(--bg);
              padding: 0.7rem 0.9rem;
              font-size: 0.875rem;
              color: var(--text);
              outline: none;
            }
            .field-input:focus {
              border-color: var(--accent);
              box-shadow: 0 0 0 3px var(--accent-soft);
            }
          `}</style>
        </ModalShell>
      )}
    </AnimatePresence>
  )
}

function Field({
  label,
  error,
  input,
}: {
  label: string
  error?: string
  input: ReactNode
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm text-[var(--text-muted)]">
        {label}
      </label>
      {input}
      {error && (
        <p className="mt-1 text-xs text-[var(--color-danger)]">{error}</p>
      )}
    </div>
  )
}
