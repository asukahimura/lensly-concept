import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from 'react'

export type PurchasePlan = 'pro' | 'team'

type ModalState =
  | { type: 'none' }
  | { type: 'download' }
  | { type: 'purchase'; plan: PurchasePlan; seats: number; price: number }

type ModalContextValue = {
  modal: ModalState
  openDownload: () => void
  openPurchase: (plan: PurchasePlan, seats: number, price: number) => void
  closeModal: () => void
}

const ModalContext = createContext<ModalContextValue | null>(null)

export function ModalProvider({ children }: { children: ReactNode }) {
  const [modal, setModal] = useState<ModalState>({ type: 'none' })

  const openDownload = useCallback(() => setModal({ type: 'download' }), [])
  const openPurchase = useCallback(
    (plan: PurchasePlan, seats: number, price: number) =>
      setModal({ type: 'purchase', plan, seats, price }),
    [],
  )
  const closeModal = useCallback(() => setModal({ type: 'none' }), [])

  return (
    <ModalContext.Provider
      value={{ modal, openDownload, openPurchase, closeModal }}
    >
      {children}
    </ModalContext.Provider>
  )
}

export function useModals() {
  const ctx = useContext(ModalContext)
  if (!ctx) throw new Error('useModals must be used within ModalProvider')
  return ctx
}
