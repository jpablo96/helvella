import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../hooks/useCart'
import { useBodyScrollLock } from '../hooks/useBodyScrollLock'
import { orderSummary } from '../utils/cart'
import { WHATSAPP_URL } from '../data/contact'
import type { Product } from '../data/types'
import ExternalLink from './ExternalLink'
import WhatsAppIcon from './icons/WhatsAppIcon'
import './Cart.css'

function BagIcon({ size = 21 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round">
      <path d="M4 7h16l1.2 13a1.5 1.5 0 0 1-1.5 1.5H4.3A1.5 1.5 0 0 1 2.8 20Z" />
      <path d="M8 10V6a4 4 0 1 1 8 0v4" />
    </svg>
  )
}

export function CartButton({ onOpen }: { onOpen: () => void }) {
  const { count, open, setOpen } = useCart()
  return (
    <button className="cart-open" aria-haspopup="dialog" aria-expanded={open}
      aria-label={'Ver carrito, ' + count + (count === 1 ? ' artículo' : ' artículos')}
      onClick={() => { onOpen(); setOpen(true) }}>
      <BagIcon />
      <span>Carrito</span>
      {count > 0 && <b>{count}</b>}
    </button>
  )
}

export function CartQuantity({ product }: { product: Product }) {
  const { quantities, change } = useCart()
  const quantity = quantities[product.id] ?? 0
  if (!product.available) return null
  if (!quantity) return (
    <button className="btn btn-order product-card-btn cart-add" aria-label={'Agregar al carrito, ' + product.name}
      onClick={() => change(product.id, 1)}>
      <BagIcon size={16} /> Agregar
    </button>
  )

  return (
    <div className="cart-step" role="group" aria-label={'Cantidad de ' + product.name}>
      <button aria-label={(quantity === 1 ? 'Quitar ' : 'Restar una unidad de ') + product.name}
        onClick={() => change(product.id, quantity - 1)}>−</button>
      <span>{quantity}</span>
      <button aria-label={'Sumar una unidad de ' + product.name}
        onClick={() => change(product.id, quantity + 1)}>+</button>
    </div>
  )
}

export default function Cart() {
  const { open, announcement } = useCart()
  return (
    <>
      <span role="status" className="cart-status">{announcement}</span>
      {open && <CartDialog />}
    </>
  )
}

function CartDialog() {
  const { lines, count, change, setOpen, notes, setNotes, temporary, announcement } = useCart()
  const dialog = useRef<HTMLDialogElement>(null)
  const summary = orderSummary(lines, notes)
  const close = () => setOpen(false)
  useBodyScrollLock(true)

  useEffect(() => {
    const modal = dialog.current!
    modal.showModal()
    return () => modal.close()
  }, [])

  return (
    <dialog ref={dialog} className="cart-dialog" aria-labelledby="cart-title" data-section="carrito"
      onCancel={close} onClick={event => { if (event.target === event.currentTarget) close() }}>
      <div className="cart-content">
        <header>
          <h2 id="cart-title">Tu carrito <em>({count})</em></h2>
          <button aria-label="Cerrar carrito" onClick={close}>×</button>
        </header>
        <span className="cart-status" role="status">{announcement}</span>
        {!count ? (
          <div className="cart-empty">
            <BagIcon size={46} />
            <h3>Tu carrito está vacío</h3>
            <p>Elegí tus flores y armá el pedido para enviarlo por WhatsApp.</p>
            <Link className="btn btn-primary" to="/catalogo" onClick={close}>Ver catálogo</Link>
          </div>
        ) : (
          <>
            <div className="cart-body">
              {temporary && <p role="alert">El carrito solo se conservará hasta que recargués la página.</p>}
              <ul>
                {lines.map(({ product, label }) => (
                  <li key={product.id}>
                    <img src={product.image} alt="" width="80" height="100" />
                    <div>
                      <h3>{product.name}</h3>
                      <p>{label}</p>
                      <div className="cart-actions">
                        <CartQuantity product={product} />
                        <button aria-label={'Eliminar ' + product.name} onClick={() => change(product.id, 0)}>Quitar</button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              <label>Detalles del pedido <span>(opcional)</span>
                <textarea rows={3} maxLength={500} value={notes} onChange={event => setNotes(event.target.value)}
                  placeholder="Colores, flores, fecha y lugar de entrega…" />
              </label>
            </div>
            <footer>
              <div className="cart-total"><span>{summary.heading}</span><strong>{summary.label}</strong></div>
              <p>{summary.pending && 'Hay piezas por cotizar. '}El taller confirma el precio final y el envío.</p>
              <ExternalLink href={WHATSAPP_URL + '?text=' + encodeURIComponent(summary.message)} className="btn btn-whatsapp">
                <WhatsAppIcon /> Pedir por WhatsApp
              </ExternalLink>
              <small>Revisá el mensaje y tocá Enviar en WhatsApp para hacer el pedido.</small>
              <Link className="studio-link" to="/catalogo" onClick={close}>Seguir comprando</Link>
            </footer>
          </>
        )}
      </div>
    </dialog>
  )
}
