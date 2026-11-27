'use client'

import { useEffect } from 'react'

interface Props {
  title: string
  onClose: () => void
  /** Tailwind width class for the panel, e.g. "max-w-3xl". */
  width?: string
  /** Remove body padding (used by the full-bleed 360° viewer). */
  bleed?: boolean
  children: React.ReactNode
}

export default function Modal({
  title,
  onClose,
  width = 'max-w-3xl',
  bleed = false,
  children,
}: Props) {
  // Esc closes; lock page scroll while open.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className={`flex max-h-full w-full ${width} flex-col overflow-hidden rounded-2xl bg-white shadow-xl`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-3">
          <h2 className="text-sm font-medium text-ink">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="rounded-md px-2 py-1 text-lg leading-none text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-ink"
          >
            ×
          </button>
        </div>
        <div className={bleed ? 'flex-1' : 'flex-1 overflow-y-auto p-5'}>
          {children}
        </div>
      </div>
    </div>
  )
}
