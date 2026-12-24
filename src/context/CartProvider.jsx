import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react'
import { CartContext } from './cart'
import { productById } from '../data/products'
import { comboKey, comboProduct } from '../data/combos'
import { cartTotals } from '../lib/order'

const STORAGE_KEY = 'saycheese-cart-v1'
const MAX_QTY = 20

// Only { id, qty } (plus { combo, picks } for a combo box) is stored — names and prices always
// come from products.js / combos.js, so a price change or a removed product can never leave a stale cart behind.
const resolve = (l) => (l.combo ? comboProduct(l.combo, l.picks) : productById[l.id])

function sanitize(lines) {
  if (!Array.isArray(lines)) return []
  return lines
    .filter((l) => l && resolve(l) && Number.isInteger(l.qty) && l.qty > 0)
    .map((l) =>
      l.combo
        ? { id: comboKey(l.combo, l.picks), combo: l.combo, picks: [...l.picks].sort(), qty: Math.min(l.qty, MAX_QTY) }
        : { id: l.id, qty: Math.min(l.qty, MAX_QTY) },
    )
}

function loadCart() {
  try {
    return sanitize(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'))
  } catch {
    return []
  }
}

function reducer(lines, action) {
  switch (action.type) {
    case 'add': {
      const existing = lines.find((l) => l.id === action.id)
      if (existing)
        return lines.map((l) => (l.id === action.id ? { ...l, qty: Math.min(l.qty + action.qty, MAX_QTY) } : l))
      return [...lines, { ...action.extra, id: action.id, qty: Math.min(action.qty, MAX_QTY) }]
    }
    case 'setQty':
      return lines.map((l) => (l.id === action.id ? { ...l, qty: Math.max(1, Math.min(action.qty, MAX_QTY)) } : l))
    case 'remove':
      return lines.filter((l) => l.id !== action.id)
    case 'clear':
      return []
    case 'replace':
      return sanitize(action.lines)
    default:
      return lines
  }
}

const emptyCustomer = { name: '', phone: '', address: '', notes: '' }

export default function CartProvider({ children }) {
  const [lines, dispatch] = useReducer(reducer, undefined, loadCart)
  const [isCartOpen, setCartOpen] = useState(false)
  const [isCheckoutOpen, setCheckoutOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const [customer, setCustomer] = useState(emptyCustomer)
  const toastTimer = useRef()

  // Persist on every change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
    } catch {
      /* storage unavailable (private mode) — cart still works for this visit */
    }
  }, [lines])

  // Keep several open tabs in sync
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key !== STORAGE_KEY) return
      try {
        dispatch({ type: 'replace', lines: JSON.parse(e.newValue || '[]') })
      } catch {
        /* ignore malformed data */
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  useEffect(() => () => clearTimeout(toastTimer.current), [])

  const showToast = useCallback((payload) => {
    clearTimeout(toastTimer.current)
    setToast({ ...payload, key: Date.now() })
    toastTimer.current = setTimeout(() => setToast(null), 2800)
  }, [])

  const addItem = useCallback(
    (id, qty = 1) => {
      const product = productById[id]
      if (!product) return
      dispatch({ type: 'add', id, qty })
      showToast({ message: 'Added to your sweet cart ♡', product })
    },
    [showToast],
  )

  // a combo box with the customer's picks; the same box with the same picks adds to the same line
  const addCombo = useCallback(
    (comboId, picks) => {
      const product = comboProduct(comboId, picks)
      if (!product) return
      dispatch({ type: 'add', id: product.id, qty: 1, extra: { combo: comboId, picks: product.picks } })
      showToast({ message: 'Box added to your sweet cart ♡', product })
    },
    [showToast],
  )

  const value = useMemo(() => {
    const items = lines.map((l) => ({ product: resolve(l), qty: l.qty }))
    const { count, subtotal, delivery, freeDelivery, toFreeDelivery, total } = cartTotals(items)
    return {
      items,
      count,
      subtotal,
      delivery,
      freeDelivery,
      toFreeDelivery,
      total,
      maxQty: MAX_QTY,
      qtyOf: (id) => lines.find((l) => l.id === id)?.qty ?? 0,
      addItem,
      addCombo,
      setQty: (id, qty) => dispatch({ type: 'setQty', id, qty }),
      increment: (id) => dispatch({ type: 'add', id, qty: 1 }),
      decrement: (id) => {
        const line = lines.find((l) => l.id === id)
        if (line && line.qty > 1) dispatch({ type: 'setQty', id, qty: line.qty - 1 })
      },
      removeItem: (id) => dispatch({ type: 'remove', id }),
      clearCart: () => dispatch({ type: 'clear' }),

      isCartOpen,
      openCart: () => {
        setCheckoutOpen(false)
        setCartOpen(true)
      },
      closeCart: () => setCartOpen(false),
      isCheckoutOpen,
      openCheckout: () => {
        setCartOpen(false)
        setCheckoutOpen(true)
      },
      closeCheckout: () => setCheckoutOpen(false),

      customer,
      setCustomer,
      toast,
      showToast,
      dismissToast: () => setToast(null),
    }
  }, [lines, addItem, addCombo, isCartOpen, isCheckoutOpen, customer, toast, showToast])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
