import { Outlet, useLocation } from 'react-router-dom'
import { useScrollToTop } from '../hooks/useScrollToTop'
import { useShopEvents } from '../hooks/useShopEvents'
import Footer from './Footer'
import Cart from './Cart'
import { CartContext, useCartState } from '../hooks/useCart'
import Navbar from './Navbar'
import WhatsAppButton from './WhatsAppButton'
import './Layout.css'

export default function Layout() {
  const cart = useCartState()
  const { pathname } = useLocation()
  useScrollToTop()
  useShopEvents(pathname)
  return (
    <CartContext.Provider value={cart}>
      <div className="layout">
        <Navbar />
        <main className="main-content">
          <Outlet />
        </main>
        <Footer />
        {pathname === '/nosotros' && <WhatsAppButton />}
      </div>
      <Cart />
    </CartContext.Provider>
  )
}
