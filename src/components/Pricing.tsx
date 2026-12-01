import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { useModals } from '../lib/modals'
import { Reveal } from './Reveal'

type Billing = 'month' | 'year' | 'lifetime'

const PRO_MONTHLY = 9
const TEAM_SEAT_MONTHLY = 7

function formatPrice(n: number) {
  if (Number.isInteger(n)) return `$${n}`
  return `$${n.toFixed(2)}`
}

function proPrice(billing: Billing): number {
  if (billing === 'lifetime') return 149
  if (billing === 'year') return Math.round(PRO_MONTHLY * 12 * 0.75)
  return PRO_MONTHLY
}

function teamSeatPrice(billing: Billing): number {
  if (billing === 'lifetime') return 99
  if (billing === 'year') return Math.round(TEAM_SEAT_MONTHLY * 12 * 0.75)
  return TEAM_SEAT_MONTHLY
}

function priceSuffix(billing: Billing) {
  if (billing === 'lifetime') return 'forever'
  if (billing === 'year') return '/year'
  return '/mo'
}

export function Pricing() {
  const { openDownload, openPurchase } = useModals()
  const [billing, setBilling] = useState<Billing>('year')
  const [seats, setSeats] = useState(5)

  const pro = proPrice(billing)
  const seat = teamSeatPrice(billing)
  const teamTotal = useMemo(() => seat * seats, [seat, seats])

  return (
    <section id="pricing" className="scroll-mt-20 border-t border-[var(--border)] py-16 sm:py-24">
      <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
        <Reveal className="mx-auto max-w-[560px] text-center">
          <h2 className="text-[32px] font-bold tracking-[-0.03em] text-[var(--text-strong)] sm:text-[40px]">
            Simple pricing
          </h2>
          <p className="mt-3 text-[16px] leading-relaxed text-[var(--text-muted)] sm:text-[17px]">
            Start free. Go Pro when you need the full studio pipeline.
          </p>
        </Reveal>

        <Reveal delay={0.05} className="mt-9 flex justify-center">
          <div
            className="relative inline-flex rounded-lg bg-[var(--bg-muted)] p-1"
            role="tablist"
            aria-label="Billing period"
          >
            {(
              [
                { id: 'month', label: 'Monthly' },
                { id: 'year', label: 'Yearly (−25%)' },
                { id: 'lifetime', label: 'Lifetime' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={billing === opt.id}
                onClick={() => setBilling(opt.id)}
                className={`relative z-10 rounded-md px-3.5 py-1.5 text-[13px] font-semibold transition-colors ${
                  billing === opt.id
                    ? 'text-[var(--text-strong)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-strong)]'
                }`}
              >
                {billing === opt.id && (
                  <motion.span
                    layoutId="billing-pill"
                    className="absolute inset-0 -z-10 rounded-md bg-[var(--bg-elevated)] shadow-sm"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                {opt.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <Reveal delay={0.05}>
            <article className="flex h-full flex-col rounded-[12px] border border-[var(--border)] bg-[var(--bg-elevated)] p-6">
              <h3 className="text-[18px] font-bold text-[var(--text-strong)]">Free</h3>
              <p className="mt-1 text-[14px] text-[var(--text-muted)]">
                For short clips and quick trials
              </p>
              <PriceDisplay amount={0} suffix="" />
              <ul className="mt-5 flex-1 space-y-2 text-[14px] text-[var(--text-muted)]">
                {[
                  'Recordings up to 5 minutes',
                  '2 ready-made backgrounds',
                  '720p export with watermark',
                ].map((f) => (
                  <li key={f} className="flex gap-2">
                    <Check size={15} className="mt-0.5 shrink-0 text-[var(--accent)]" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={openDownload}
                className="btn-secondary mt-7 w-full"
              >
                Download Free
              </button>
            </article>
          </Reveal>

          <Reveal delay={0.12}>
            <article className="relative flex h-full flex-col rounded-[12px] border-2 border-[var(--accent)] bg-[var(--bg-elevated)] p-6">
              <span className="absolute -top-2.5 left-5 rounded bg-[var(--accent)] px-2 py-0.5 text-[11px] font-bold text-white">
                Popular
              </span>
              <h3 className="text-[18px] font-bold text-[var(--text-strong)]">Pro</h3>
              <p className="mt-1 text-[14px] text-[var(--text-muted)]">
                The full studio toolkit
              </p>
              <PriceDisplay amount={pro} suffix={priceSuffix(billing)} />
              <ul className="mt-5 flex-1 space-y-2 text-[14px] text-[var(--text-muted)]">
                {[
                  'Unlimited recording',
                  'Auto-Zoom & Cursor Highlight',
                  '4K export, no watermark',
                  'Custom presets',
                ].map((f) => (
                  <li key={f} className="flex gap-2">
                    <Check size={15} className="mt-0.5 shrink-0 text-[var(--accent)]" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => openPurchase('pro', 1, pro)}
                className="btn-primary mt-7 w-full"
              >
                Buy Pro
              </button>
            </article>
          </Reveal>

          <Reveal delay={0.18}>
            <article className="flex h-full flex-col rounded-[12px] border border-[var(--border)] bg-[var(--bg-elevated)] p-6">
              <h3 className="text-[18px] font-bold text-[var(--text-strong)]">Team</h3>
              <p className="mt-1 text-[14px] text-[var(--text-muted)]">
                Shared presets for your team
              </p>
              <PriceDisplay amount={teamTotal} suffix={priceSuffix(billing)} />
              <div className="mt-4">
                <div className="mb-2 flex justify-between text-[13px]">
                  <span className="font-medium text-[var(--text-muted)]">Seats</span>
                  <span className="tabular-nums font-semibold text-[var(--text-strong)]">
                    {seats}
                  </span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={20}
                  value={seats}
                  onChange={(e) => setSeats(Number(e.target.value))}
                  className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[var(--bg-soft)] accent-[var(--accent)]"
                />
                <p className="mt-2 text-[12px] text-[var(--text-muted)]">
                  {formatPrice(seat)} per seat
                </p>
              </div>
              <ul className="mt-5 flex-1 space-y-2 text-[14px] text-[var(--text-muted)]">
                {[
                  'Everything in Pro',
                  'Shared preset library',
                  'Centralized billing',
                ].map((f) => (
                  <li key={f} className="flex gap-2">
                    <Check size={15} className="mt-0.5 shrink-0 text-[var(--accent)]" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => openPurchase('team', seats, teamTotal)}
                className="btn-secondary mt-7 w-full"
              >
                Buy Team
              </button>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function PriceDisplay({ amount, suffix }: { amount: number; suffix: string }) {
  return (
    <div className="mt-4 flex items-baseline gap-1.5">
      <AnimatePresence mode="wait">
        <motion.span
          key={`${amount}-${suffix}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="text-[36px] font-bold tracking-[-0.03em] text-[var(--text-strong)] tabular-nums"
        >
          {formatPrice(amount)}
        </motion.span>
      </AnimatePresence>
      {suffix && (
        <span className="text-[13px] text-[var(--text-muted)]">{suffix}</span>
      )}
    </div>
  )
}
