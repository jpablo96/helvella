import ProductDetail from './pages/ProductDetail'
import { PAGES } from './data/seo'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import About from './pages/About'
import Calendar from './pages/Calendar'
import Catalog from './pages/Catalog'
import Gallery from './pages/Gallery'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

/** Route table, shared by the browser app and the build-time pre-renderer. */
export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="catalogo" element={<Catalog />} />
        <Route path={PAGES.roses.path} element={<ProductDetail page="roses" />} />
        <Route path={PAGES.lotus.path} element={<ProductDetail page="lotus" />} />
        <Route path="galeria" element={<Gallery />} />
        <Route path={PAGES.calendar.path} element={<Calendar />} />
        <Route path="nosotros" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
