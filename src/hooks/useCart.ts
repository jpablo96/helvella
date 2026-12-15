import { createContext, useContext, useEffect, useState } from 'react'
import { products, rosesInVase } from '../data/products'
import { cartLines, type Quantities } from '../utils/cart'

const orderable = [...products, rosesInVase]
const storageKey = 'helvella:carrito:v1'

function readCart(): Quantities {
  const raw = JSON.parse(localStorage.getItem(storageKey) ?? '{}')
  if (!raw || typeof raw !== 'object') return {}
  return Object.fromEntries(cartLines(orderable, raw).map(line => [line.product.id, line.quantity]))
}

export function useCartState() {
  const [quantities, setQuantities] = useState<Quantities>({})
  const [notes, setNotes] = useState('')
  const [open, setOpen] = useState(false)
  const [temporary, setTemporary] = useState(false)
  const [announcement, announce] = useState('')
  const lines = cartLines(orderable, quantities)
  const count = lines.reduce((sum, line) => sum + line.quantity, 0)

  useEffect(() => {
    function load() {
      try {
        const saved = readCart()
        setQuantities(saved)
        if (!Object.keys(saved).length) setNotes('')
      } catch { setTemporary(true) }
    }
    function sync(event: StorageEvent) {
      if (event.key === storageKey || event.key === null) load()
    }
    load()
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])

  function change(id: string, quantity: number) {
    const product = orderable.find(item => item.id === id && item.available)
    if (!product || !Number.isSafeInteger(quantity) || quantity < 0) return
    const next = { ...quantities }
    if (quantity) next[id] = quantity
    else delete next[id]
    if (!Object.keys(next).length) setNotes('')
    setQuantities(next)
    announce(quantity ? product.name + ' en el carrito, ' + quantity : 'Quitaste ' + product.name + ' del carrito')
    try {
      localStorage.setItem(storageKey, JSON.stringify(next))
      setTemporary(false)
    } catch { setTemporary(true) }
  }

  return { quantities, lines, count, change, open, setOpen, notes, setNotes, temporary, announcement }
}

export const CartContext = createContext<ReturnType<typeof useCartState> | null>(null)

export function useCart() {
  const cart = useContext(CartContext)
  if (!cart) throw new Error('Falta el contexto del carrito')
  return cart
}
