import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'

/**
 * Modal accesible y reutilizable.
 * - Cierra con Escape, clic en el fondo o el botón X.
 * - Bloquea el scroll del body mientras está abierto.
 * - Devuelve el foco al elemento que lo abrió.
 */
export default function Modal({ open, onClose, title, subtitle, children, size = 'lg' }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const previouslyFocused = document.activeElement
    const FOCUSABLE =
      'a[href], button:not([disabled]), iframe, video[controls], [tabindex]:not([tabindex="-1"])'

    // Escape cierra; Tab queda atrapado dentro del diálogo (aria-modal no lo impide por sí solo)
    const onKey = (e) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key !== 'Tab' || !dialogRef.current) return
      const items = [...dialogRef.current.querySelectorAll(FOCUSABLE)]
      if (items.length === 0) {
        e.preventDefault()
        return
      }
      const first = items[0]
      const last = items[items.length - 1]
      const active = document.activeElement
      if (e.shiftKey && (active === first || active === dialogRef.current)) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && active === last) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialogRef.current?.focus()

    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      previouslyFocused?.focus?.()
    }
  }, [open, onClose])

  if (!open) return null

  const width = size === 'xl' ? 'max-w-4xl' : 'max-w-2xl'

  return createPortal(
    <div className="no-print fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6">
      {/* Fondo */}
      <div
        className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm motion-safe:animate-[fadeIn_.2s_ease]"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Contenido */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        tabIndex={-1}
        className={`relative flex max-h-[92vh] w-full ${width} flex-col overflow-hidden rounded-t-2xl border border-line bg-surface shadow-2xl outline-none motion-safe:animate-[modalIn_.25s_ease] sm:rounded-2xl`}
      >
        <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-4">
          <div>
            <h3 id="modal-title" className="text-lg font-semibold text-ink">
              {title}
            </h3>
            {subtitle && <p className="mt-0.5 text-sm text-muted">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="-mr-2 flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted transition hover:bg-accent-soft hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-2"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="overflow-y-auto px-6 py-5">{children}</div>
      </div>
    </div>,
    document.body,
  )
}
