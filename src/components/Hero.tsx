import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { detectOS, type DetectedOS } from '../lib/os'
import { useModals } from '../lib/modals'

export function Hero() {
  const { openDownload, openPurchase } = useModals()
  const [os, setOs] = useState<DetectedOS>('Windows')

  useEffect(() => {
    setOs(detectOS())
  }, [])

  return (
    <section id="top" className="bg-[var(--bg)] pt-[88px] pb-10 sm:pt-[104px] sm:pb-14">
      <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-[860px] text-center"
        >
          <h1 className="text-[44px] font-bold leading-[1.05] tracking-[-0.04em] text-balance text-[var(--text-strong)] sm:text-[60px] md:text-[72px]">
            Screen recording that looks like a{' '}
            <span className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-soft)] px-3.5 py-1 align-middle text-[0.88em] text-[var(--accent)] sm:px-4">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--accent)]" />
              studio
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-[540px] text-[18px] leading-relaxed text-[var(--text-muted)] sm:text-[19px]">
            Auto-zoom, soft shadows, and backgrounds in one click — no Premiere
            required.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-2.5 sm:flex-row">
            <button
              type="button"
              onClick={openDownload}
              className="btn-primary min-w-[220px] px-5 py-3"
            >
              Download free for {os}
            </button>
            <button
              type="button"
              onClick={() => openPurchase('pro', 1, 9)}
              className="btn-secondary min-w-[160px] px-5 py-3"
            >
              Buy Pro
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-12 max-w-[960px] sm:mt-16"
        >
          <HeroPreview />
        </motion.div>
      </div>
    </section>
  )
}

function HeroPreview() {
  return (
    <div className="overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--preview-frame)] p-3 shadow-[0_20px_50px_-16px_var(--shadow-color)] sm:p-5 md:p-6">
      <div className="overflow-hidden rounded-[8px] border border-[var(--border)] bg-[var(--preview-ui)]">
        <div className="flex items-center gap-2 border-b border-[var(--border)] bg-[var(--preview-sidebar)] px-3 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#e3e2de]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#e3e2de]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#e3e2de]" />
          <span className="ml-2 text-[12px] text-[var(--text-muted)]">
            product-demo.mp4
          </span>
        </div>
        <div className="relative aspect-[16/9] overflow-hidden bg-[var(--bg-muted)]">
          <motion.img
            src="/images/ui-app.jpg"
            alt="Product interface recording preview"
            className="absolute inset-0 h-full w-full object-cover"
            animate={{ scale: [1, 1.08, 1.08, 1] }}
            transition={{
              duration: 9,
              times: [0, 0.28, 0.72, 1],
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <motion.div
            className="pointer-events-none absolute h-8 w-8 -translate-x-1/2 -translate-y-1/2"
            animate={{
              left: ['28%', '64%', '48%', '28%'],
              top: ['34%', '46%', '62%', '34%'],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <span className="absolute inset-0 rounded-full bg-[var(--accent)]/30" />
            <span className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent)]" />
          </motion.div>
        </div>
      </div>
    </div>
  )
}
