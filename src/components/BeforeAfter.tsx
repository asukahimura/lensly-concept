import { useCallback, useRef, useState, type PointerEvent } from 'react'
import { Reveal } from './Reveal'

export function BeforeAfter() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState(50)
  const dragging = useRef(false)

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const next = ((clientX - rect.left) / rect.width) * 100
    setPos(Math.min(98, Math.max(2, next)))
  }, [])

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    dragging.current = true
    e.currentTarget.setPointerCapture?.(e.pointerId)
    updateFromClientX(e.clientX)
  }

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return
    updateFromClientX(e.clientX)
  }

  const onPointerUp = () => {
    dragging.current = false
  }

  return (
    <section id="compare" className="scroll-mt-20 border-t border-[var(--border)] py-16 sm:py-24">
      <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
        <Reveal className="mx-auto max-w-[560px] text-center">
          <h2 className="text-[32px] font-bold tracking-[-0.03em] text-[var(--text-strong)] sm:text-[40px]">
            Before & after
          </h2>
          <p className="mt-3 text-[16px] leading-relaxed text-[var(--text-muted)] sm:text-[17px]">
            Raw capture on the left, studio polish on the right. Drag the handle.
          </p>
        </Reveal>

        <Reveal y={40} className="mt-12">
          <div
            ref={containerRef}
            className="relative mx-auto aspect-[16/10] max-w-[860px] cursor-col-resize select-none overflow-hidden rounded-[12px] border border-[var(--border)] touch-none shadow-[0_12px_32px_-12px_var(--shadow-color)]"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            role="img"
            aria-label="Compare raw and polished screen recording"
          >
            <div className="absolute inset-0">
              <PolishedFrame />
              <span className="absolute right-3 top-3 rounded-md bg-black/55 px-2 py-1 text-[11px] font-medium text-white">
                After
              </span>
            </div>

            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
            >
              <RawFrame />
              <span className="absolute left-3 top-3 rounded-md bg-black/55 px-2 py-1 text-[11px] font-medium text-white">
                Before
              </span>
            </div>

            <div
              className="absolute inset-y-0 z-10 w-px bg-white"
              style={{ left: `${pos}%`, transform: 'translateX(-50%)' }}
            >
              <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] shadow-md">
                <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                  <path
                    d="M6 4L2 9l4 5M12 4l4 5-4 5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-[var(--text-strong)]"
                  />
                </svg>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function RawFrame() {
  return (
    <div className="relative h-full w-full bg-[#1a1a1a]">
      <img
        src="/images/code.jpg"
        alt="Raw unpolished screen capture"
        className="h-full w-full object-cover brightness-[0.85] contrast-[0.95] saturate-[0.7]"
      />
      <div className="pointer-events-none absolute inset-0 bg-black/10" />
    </div>
  )
}

function PolishedFrame() {
  return (
    <div
      className="flex h-full w-full items-center justify-center p-6 sm:p-10"
      style={{
        background:
          'linear-gradient(145deg, #e3eef8 0%, #f0f6fb 50%, #dce8f4 100%)',
      }}
    >
      <div
        className="h-full w-full overflow-hidden rounded-[10px]"
        style={{ boxShadow: '0 20px 40px rgba(15,15,15,0.14)' }}
      >
        <img
          src="/images/workspace.jpg"
          alt="Polished studio-style recording"
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  )
}
