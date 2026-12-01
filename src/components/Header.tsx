import { useEffect, useRef, useState } from 'react'
import { Moon, Sun, Menu, X, ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Logo } from './Logo'
import { useTheme } from '../lib/theme'
import { useModals } from '../lib/modals'

type DropdownItem = {
  href: string
  label: string
  description: string
}

const productItems: DropdownItem[] = [
  {
    href: '#features',
    label: 'Mini editor',
    description: 'Padding, shadows, and backgrounds live',
  },
  {
    href: '#features',
    label: 'Auto-Zoom',
    description: 'Follow the cursor without editing',
  },
  {
    href: '#compare',
    label: 'Studio polish',
    description: 'Turn raw captures into finished clips',
  },
]

const resourceItems: DropdownItem[] = [
  {
    href: '#compare',
    label: 'Before & after',
    description: 'See the difference in one drag',
  },
  {
    href: '#pricing',
    label: 'Plans overview',
    description: 'Free, Pro, and Team side by side',
  },
  {
    href: '#top',
    label: 'Download',
    description: 'Get Lensly for your OS',
  },
]

export function Header() {
  const { theme, toggleTheme } = useTheme()
  const { openDownload } = useModals()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState<'product' | 'resources' | null>(null)
  const navRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpenMenu(null)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenu(null)
    }
    window.addEventListener('mousedown', onPointerDown)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('mousedown', onPointerDown)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background,box-shadow] duration-200 ${
        scrolled
          ? 'bg-[color-mix(in_srgb,var(--bg)_92%,transparent)] shadow-[0_1px_0_var(--border)] backdrop-blur-md'
          : 'bg-[var(--bg)]'
      }`}
    >
      <div className="mx-auto flex h-[60px] max-w-[1100px] items-center justify-between px-5 sm:px-8">
        <div className="flex items-center gap-6" ref={navRef}>
          <Logo size={34} />

          <nav className="hidden items-center gap-0.5 md:flex" aria-label="Main">
            <NavDropdown
              label="Product"
              open={openMenu === 'product'}
              onToggle={() =>
                setOpenMenu((m) => (m === 'product' ? null : 'product'))
              }
              items={productItems}
              onNavigate={() => setOpenMenu(null)}
            />
            <NavDropdown
              label="Resources"
              open={openMenu === 'resources'}
              onToggle={() =>
                setOpenMenu((m) => (m === 'resources' ? null : 'resources'))
              }
              items={resourceItems}
              onNavigate={(href) => {
                setOpenMenu(null)
                if (href === '#top') openDownload()
              }}
            />
            <a
              href="#pricing"
              className="rounded-md px-2.5 py-1.5 text-[14px] font-medium text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-muted)] hover:text-[var(--text-strong)]"
            >
              Pricing
            </a>
          </nav>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-muted)] hover:text-[var(--text-strong)]"
            aria-label={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button
            type="button"
            onClick={openDownload}
            className="btn-primary hidden h-8 px-3 text-[13px] sm:inline-flex"
          >
            Download
          </button>

          <button
            type="button"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[var(--text-strong)] md:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-[var(--border)] bg-[var(--bg)] md:hidden"
          >
            <nav className="flex flex-col gap-4 px-4 py-4" aria-label="Mobile">
              <MobileGroup
                title="Product"
                items={productItems}
                onNavigate={() => setMobileOpen(false)}
              />
              <MobileGroup
                title="Resources"
                items={resourceItems}
                onNavigate={(href) => {
                  setMobileOpen(false)
                  if (href === '#top') openDownload()
                }}
              />
              <a
                href="#pricing"
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2 text-[15px] font-medium text-[var(--text-strong)] hover:bg-[var(--bg-muted)]"
              >
                Pricing
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  openDownload()
                }}
                className="btn-primary mt-1"
              >
                Download
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

function NavDropdown({
  label,
  open,
  onToggle,
  items,
  onNavigate,
}: {
  label: string
  open: boolean
  onToggle: () => void
  items: DropdownItem[]
  onNavigate: (href: string) => void
}) {
  return (
    <div className="relative">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-[14px] font-medium transition-colors ${
          open
            ? 'bg-[var(--bg-muted)] text-[var(--text-strong)]'
            : 'text-[var(--text-muted)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-strong)]'
        }`}
      >
        {label}
        <ChevronDown
          size={14}
          className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-[calc(100%+8px)] left-0 z-50 w-[300px] overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--bg-elevated)] p-1.5 shadow-[0_16px_40px_-12px_var(--shadow-color)]"
          >
            {items.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  if (item.href === '#top') e.preventDefault()
                  onNavigate(item.href)
                }}
                className="block rounded-lg px-3 py-2.5 transition-colors hover:bg-[var(--bg-muted)]"
              >
                <div className="text-[14px] font-semibold text-[var(--text-strong)]">
                  {item.label}
                </div>
                <div className="mt-0.5 text-[12px] leading-snug text-[var(--text-muted)]">
                  {item.description}
                </div>
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function MobileGroup({
  title,
  items,
  onNavigate,
}: {
  title: string
  items: DropdownItem[]
  onNavigate: (href: string) => void
}) {
  return (
    <div>
      <p className="mb-1 px-3 text-[12px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
        {title}
      </p>
      {items.map((item) => (
        <a
          key={item.label}
          href={item.href}
          onClick={(e) => {
            if (item.href === '#top') e.preventDefault()
            onNavigate(item.href)
          }}
          className="block rounded-md px-3 py-2 hover:bg-[var(--bg-muted)]"
        >
          <div className="text-[15px] font-medium text-[var(--text-strong)]">
            {item.label}
          </div>
          <div className="text-[12px] text-[var(--text-muted)]">
            {item.description}
          </div>
        </a>
      ))}
    </div>
  )
}
