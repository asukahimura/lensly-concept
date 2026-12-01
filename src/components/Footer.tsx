import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] py-12">
      <div className="mx-auto flex max-w-[1100px] flex-col items-start justify-between gap-8 px-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <Logo size={40} />
          <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-[var(--text-muted)]">
            Studio-grade screen recording for people who show the product, not
            the mouse pixels.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-[14px] font-medium text-[var(--text-muted)]">
          <a href="#features" className="hover:text-[var(--text-strong)]">
            Features
          </a>
          <a href="#compare" className="hover:text-[var(--text-strong)]">
            Compare
          </a>
          <a href="#pricing" className="hover:text-[var(--text-strong)]">
            Pricing
          </a>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-[1100px] px-5 text-[12px] text-[var(--text-muted)] sm:px-8">
        © {new Date().getFullYear()} Lensly. Demo landing — payments are simulated.
      </p>
    </footer>
  )
}
