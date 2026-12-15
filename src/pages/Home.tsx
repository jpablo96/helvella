import { Link } from 'react-router-dom'
import { selection } from '../data/products'
import { getHomeGalleryPreview } from '../data/gallery'
import Faq from '../components/Faq'
import GalleryCard from '../components/GalleryCard'
import HomeCarousel from '../components/home/HomeCarousel'
import HomeHero from '../components/home/HomeHero'
import UpcomingDates from '../components/home/UpcomingDates'
import OrderCta from '../components/OrderCta'
import ProductCard from '../components/ProductCard'
import Seo from '../components/Seo'
import '../styles/browse-layout.css'
import './Home.css'

export default function Home() {
  return (
    <>
      <Seo page="home" />
      <HomeHero />
      <section className="studio-block container" data-section="seleccion">
        <div className="studio-header">
          <h2>Selección del taller</h2>
          <Link className="studio-link" to="/catalogo">Ver todo el catálogo →</Link>
        </div>
        <HomeCarousel label="Selección del taller" trackClassName="studio-selection">
          {selection.map((product) => <ProductCard key={product.id} product={product} hideNote />)}
        </HomeCarousel>
      </section>
      <section className="studio-block container" data-section="inspiracion">
        <div className="studio-header">
          <h2>Hechas por Helvella</h2>
          <Link className="studio-link" to="/galeria">Ver galería completa →</Link>
        </div>
        <HomeCarousel label="Hechas por Helvella" trackClassName="studio-grid">
          {getHomeGalleryPreview().map((item) => <GalleryCard key={item.id} item={item} preview />)}
        </HomeCarousel>
        <p className="studio-more"><Link className="studio-link" to="/catalogo/rosas-eternas">Personalizá un arreglo de rosas eternas →</Link></p>
      </section>
      <UpcomingDates />
      <div className="container studio-end" data-section="pedido">
        <OrderCta />
        <Faq />
      </div>
    </>
  )
}
