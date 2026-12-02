import { useEffect, useRef } from 'react'

let locks = 0

/**
 * For drawers / modals / menus while `open`:
 *  - locks page scroll (ref-counted, so overlays can stack)
 *  - closes on Escape
 *  - moves focus into the panel (give it tabIndex={-1}) and restores it afterwards
 *  - keeps Tab focus inside the panel
 * Returns a ref to attach to the panel element.
 */
export default function useOverlay(open, onClose) {
  const panelRef = useRef(null)
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  })

  useEffect(() => {
    if (!open) return
    const previouslyFocused = document.activeElement

    locks += 1
    document.documentElement.style.overflow = 'hidden'

    const focusables = () =>
      panelRef.current
        ? [...panelRef.current.querySelectorAll('a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])')]
        : []

    const raf = requestAnimationFrame(() => {
      // Focus the dialog itself (not the first field) so phones don't pop the keyboard
      const target = panelRef.current?.querySelector('[data-autofocus]') ?? panelRef.current
      target?.focus({ preventScroll: true })
    })

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        onCloseRef.current?.()
      } else if (e.key === 'Tab') {
        const els = focusables()
        if (!els.length) return
        const first = els[0]
        const last = els[els.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)

    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('keydown', onKey)
      locks -= 1
      if (locks <= 0) {
        locks = 0
        document.documentElement.style.overflow = ''
      }
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus({ preventScroll: true })
    }
  }, [open])

  return panelRef
}
