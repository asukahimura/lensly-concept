import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { MiniEditor } from './components/MiniEditor'
import { BeforeAfter } from './components/BeforeAfter'
import { Pricing } from './components/Pricing'
import { Footer } from './components/Footer'
import { DownloadModal } from './components/modals/DownloadModal'
import { PurchaseModal } from './components/modals/PurchaseModal'
import { ThemeProvider } from './lib/theme'
import { ModalProvider } from './lib/modals'

export default function App() {
  return (
    <ThemeProvider>
      <ModalProvider>
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
          <Header />
          <main>
            <Hero />
            <MiniEditor />
            <BeforeAfter />
            <Pricing />
          </main>
          <Footer />
          <DownloadModal />
          <PurchaseModal />
        </div>
      </ModalProvider>
    </ThemeProvider>
  )
}
