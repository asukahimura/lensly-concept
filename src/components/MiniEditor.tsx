import { useCallback, useRef, useState, type CSSProperties } from 'react'
import { motion } from 'framer-motion'
import { Reveal } from './Reveal'

const gradients = [
  {
    id: 'mist',
    label: 'Mist',
    value: 'linear-gradient(145deg, #e8eef5 0%, #f4f6f8 50%, #ebe7f0 100%)',
  },
  {
    id: 'sand',
    label: 'Sand',
    value: 'linear-gradient(145deg, #f3efe6 0%, #faf7f1 50%, #efe8dc 100%)',
  },
  {
    id: 'sage',
    label: 'Sage',
    value: 'linear-gradient(145deg, #e4eee8 0%, #f2f7f4 50%, #dde8e1 100%)',
  },
  {
    id: 'sky',
    label: 'Sky',
    value: 'linear-gradient(145deg, #e3eef8 0%, #f0f6fb 50%, #dce8f4 100%)',
  },
  {
    id: 'ink',
    label: 'Ink',
    value: 'linear-gradient(145deg, #2f3437 0%, #373c3f 50%, #25292c 100%)',
  },
]

export function MiniEditor() {
  const stageRef = useRef<HTMLDivElement>(null)
  const [bg, setBg] = useState(gradients[0].id)
  const [padding, setPadding] = useState(36)
  const [radius, setRadius] = useState(12)
  const [shadow, setShadow] = useState(40)
  const [autoZoom, setAutoZoom] = useState(true)
  const [cursorHighlight, setCursorHighlight] = useState(true)

  const applyVar = useCallback((name: string, value: string) => {
    stageRef.current?.style.setProperty(name, value)
  }, [])

  const onPadding = (v: number) => {
    setPadding(v)
    applyVar('--ed-pad', `${v}px`)
  }
  const onRadius = (v: number) => {
    setRadius(v)
    applyVar('--ed-radius', `${v}px`)
  }
  const onShadow = (v: number) => {
    setShadow(v)
    applyVar('--ed-shadow', `${v}px`)
  }

  const activeGradient =
    gradients.find((g) => g.id === bg)?.value ?? gradients[0].value

  return (
    <section id="features" className="scroll-mt-20 border-t border-[var(--border)] py-16 sm:py-24">
      <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
        <Reveal className="mx-auto max-w-[560px] text-center">
          <h2 className="text-[32px] font-bold tracking-[-0.03em] text-[var(--text-strong)] sm:text-[40px]">
            Try the mini editor
          </h2>
          <p className="mt-3 text-[16px] leading-relaxed text-[var(--text-muted)] sm:text-[17px]">
            Tweak background, padding, and shadow — the preview updates instantly.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_260px] lg:gap-10">
          <Reveal y={36}>
            <div
              ref={stageRef}
              className="relative min-h-[300px] overflow-hidden rounded-[12px] border border-[var(--border)] sm:min-h-[400px]"
              style={
                {
                  background: activeGradient,
                  '--ed-pad': `${padding}px`,
                  '--ed-radius': `${radius}px`,
                  '--ed-shadow': `${shadow}px`,
                } as CSSProperties
              }
            >
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                style={{ padding: 'var(--ed-pad)' }}
                animate={autoZoom ? { scale: [1, 1.06, 1] } : { scale: 1 }}
                transition={
                  autoZoom
                    ? { duration: 5, repeat: Infinity, ease: 'easeInOut' }
                    : { duration: 0.3 }
                }
              >
                <div
                  className="relative h-full w-full overflow-hidden"
                  style={{
                    borderRadius: 'var(--ed-radius)',
                    boxShadow:
                      '0 calc(var(--ed-shadow) * 0.4) var(--ed-shadow) rgba(15,15,15,0.18)',
                  }}
                >
                  <img
                    src="/images/dashboard.jpg"
                    alt="Dashboard screen being polished"
                    className="h-full w-full object-cover"
                  />
                  {cursorHighlight && (
                    <motion.div
                      className="pointer-events-none absolute h-9 w-9 -translate-x-1/2 -translate-y-1/2"
                      animate={{
                        left: ['30%', '62%', '48%', '30%'],
                        top: ['35%', '48%', '62%', '35%'],
                      }}
                      transition={{
                        duration: 7,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    >
                      <span className="absolute inset-0 rounded-full bg-[var(--accent)]/25" />
                      <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent)]" />
                    </motion.div>
                  )}
                </div>
              </motion.div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col gap-5">
            <div>
              <p className="mb-2.5 text-[13px] font-medium text-[var(--text-muted)]">
                Background
              </p>
              <div className="flex flex-wrap gap-2">
                {gradients.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    title={g.label}
                    onClick={() => setBg(g.id)}
                    className={`h-9 w-9 rounded-md border border-[var(--border)] transition-shadow ${
                      bg === g.id
                        ? 'shadow-[0_0_0_2px_var(--bg),0_0_0_4px_var(--accent)]'
                        : ''
                    }`}
                    style={{ background: g.value }}
                    aria-label={g.label}
                  />
                ))}
              </div>
            </div>

            <Slider
              label="Padding"
              value={padding}
              min={12}
              max={72}
              onChange={onPadding}
            />
            <Slider
              label="Border Radius"
              value={radius}
              min={0}
              max={28}
              onChange={onRadius}
            />
            <Slider
              label="Shadow"
              value={shadow}
              min={0}
              max={72}
              onChange={onShadow}
            />

            <div className="space-y-3 border-t border-[var(--border)] pt-4">
              <Toggle
                label="Auto-Zoom"
                checked={autoZoom}
                onChange={setAutoZoom}
              />
              <Toggle
                label="Cursor Highlight"
                checked={cursorHighlight}
                onChange={setCursorHighlight}
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Slider({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string
  value: number
  min: number
  max: number
  onChange: (v: number) => void
}) {
  return (
    <label className="block">
      <div className="mb-2 flex items-center justify-between text-[13px]">
        <span className="font-medium text-[var(--text-muted)]">{label}</span>
        <span className="tabular-nums text-[var(--text)]">{value}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[var(--bg-soft)] accent-[var(--accent)]"
      />
    </label>
  )
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string
  checked: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between text-[14px]"
    >
      <span className="font-medium text-[var(--text-strong)]">{label}</span>
      <span
        className={`relative h-5 w-9 rounded-full transition-colors ${
          checked ? 'bg-[var(--accent)]' : 'bg-[var(--bg-soft)]'
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-white shadow-sm transition-transform ${
            checked ? 'translate-x-4' : 'translate-x-0'
          }`}
        />
      </span>
    </button>
  )
}
