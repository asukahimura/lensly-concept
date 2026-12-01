import { useEffect, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Copy, Download, X } from 'lucide-react'
import { detectOS, downloadFileName } from '../../lib/os'
import { useModals } from '../../lib/modals'

const FAKE_SHA =
  'a3f8c2e91b7d4e6f0a1c5b8d2e9f3a7c6b4d1e8f0a2c5b7d9e1f3a6c8b0d2e4f'

export function DownloadModal() {
  const { modal, closeModal } = useModals()
  const open = modal.type === 'download'
  const [phase, setPhase] = useState<'idle' | 'downloading' | 'done'>('idle')
  const [progress, setProgress] = useState(0)
  const [copied, setCopied] = useState(false)
  const os = detectOS()
  const fileName = downloadFileName(os)

  useEffect(() => {
    if (!open) {
      setPhase('idle')
      setProgress(0)
      setCopied(false)
      return
    }

    setPhase('downloading')
    setProgress(0)
    const start = performance.now()
    const duration = 1800
    let raf = 0

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      setProgress(Math.round(t * 100))
      if (t < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        setPhase('done')
        const blob = new Blob(
          [`Lensly Free installer placeholder for ${os}\nSHA-256: ${FAKE_SHA}\n`],
          { type: 'text/plain' },
        )
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = fileName.replace(/\.(dmg|exe|AppImage)$/, '.txt')
        a.click()
        URL.revokeObjectURL(url)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [open, os, fileName])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, closeModal])

  const copyHash = async () => {
    await navigator.clipboard.writeText(FAKE_SHA)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <AnimatePresence>
      {open && (
        <ModalShell onClose={closeModal}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-[-0.02em] text-[var(--text-strong)]">
                Download Lensly Free
              </h2>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Build for {os} · {fileName}
              </p>
            </div>
            <CloseBtn onClick={closeModal} />
          </div>

          <div className="mt-8">
            {phase === 'downloading' && (
              <div>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-[var(--text-muted)]">
                    <Download size={16} className="animate-pulse" />
                    Downloading…
                  </span>
                  <span className="tabular-nums">{progress}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-[var(--bg-muted)]">
                  <motion.div
                    className="h-full rounded-full bg-[var(--accent)]"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ ease: 'linear', duration: 0.05 }}
                  />
                </div>
              </div>
            )}

            {phase === 'done' && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div className="flex items-center gap-2 text-[var(--accent)]">
                  <Check size={18} />
                  <span className="text-sm font-medium">File ready</span>
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-muted)] p-4">
                  <p className="mb-2 text-xs font-medium uppercase tracking-wide text-[var(--text-muted)]">
                    SHA-256
                  </p>
                  <p className="break-all font-mono text-xs leading-relaxed text-[var(--text)]">
                    {FAKE_SHA}
                  </p>
                  <button
                    type="button"
                    onClick={copyHash}
                    className="mt-3 inline-flex items-center gap-2 rounded-lg bg-[var(--bg-elevated)] px-3 py-2 text-sm transition-colors hover:bg-[var(--bg)]"
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    {copied ? 'Copied' : 'Copy hash'}
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </ModalShell>
      )}
    </AnimatePresence>
  )
}

function ModalShell({
  children,
  onClose,
}: {
  children: ReactNode
  onClose: () => void
}) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-end justify-center p-4 sm:items-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <button
        type="button"
        className="absolute inset-0 bg-black/55 backdrop-blur-sm"
        aria-label="Close"
        onClick={onClose}
      />
      <motion.div
        role="dialog"
        aria-modal="true"
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
        className="relative w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 shadow-2xl"
      >
        {children}
      </motion.div>
    </motion.div>
  )
}

function CloseBtn({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-muted)] hover:text-[var(--text)]"
      aria-label="Close"
    >
      <X size={18} />
    </button>
  )
}

export { ModalShell, CloseBtn }
