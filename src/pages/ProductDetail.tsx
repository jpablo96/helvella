import { Link } from 'react-router-dom'
import { galleryAlt, galleryItems } from '../data/gallery'
import { CartQuantity } from '../components/Cart'
import { productById, rosesInVase } from '../data/products'
import { PAGES } from '../data/seo'
import Seo from '../components/Seo'
import WhatsAppOrderLink from '../components/WhatsAppOrderLink'
import './ProductDetail.css'

export default function ProductDetail({ page }: { page: 'roses' | 'lotus' }) {
  const roses = page === 'roses'
  const product = roses ? rosesInVase : productById('broche-loto-rosa')
  const title = roses ? 'Rosas eternas de limpiapipas en Costa Rica' : product.name
  const examples = galleryItems.filter((item) =>
    roses ? ['post1', 'post24', 'post26', 'post11'].includes(item.id) : item.id === 'post14',
  )
  const main = examples.find((item) => item.id === (roses ? 'post1' : 'post14'))!

  return (
    <article className="piece container" data-item={product.id} data-section="ficha">
      <Seo page={page} />
      <nav className="piece-nav" aria-label="Ruta de navegación">
        <Link to="/">Inicio</Link> / <Link to="/catalogo">Catálogo</Link> / <span aria-current="page">{PAGES[page].breadcrumb}</span>
      </nav>
      <div className="piece-main">
        <img className="piece-photo" src={roses ? main.images[0] : product.image}
          alt={galleryAlt(main, 0)} fetchPriority="high" />
        <div>
          <span className="studio-label">Hecho a mano en Costa Rica</span>
          <h1>{title}</h1>
          <p className="piece-price">{!product.available ? 'Próximamente' : product.priceFrom ? 'Desde ' + product.price : product.price}</p>
          <p>{roses
            ? 'Combiná rosas rojo vino y blancas o elegí tus propios tonos. Formamos cada pétalo a mano y armamos el arreglo en un florero a tu gusto.'
            : 'Un pequeño loto de pétalos rosados y hojas verdes para llevar en la solapa. Lo hacemos a mano con limpiapipas.'}</p>
          <h2>{roses ? '¿Cómo se cotiza?' : 'Antes de pedirlo'}</h2>
          <p>{roses
            ? 'El precio depende del número de rosas, el tamaño del florero y los detalles que querás agregar. Contanos tu idea y tu presupuesto.'
            : 'Contanos en qué prenda lo vas a usar. Por WhatsApp te confirmamos el tipo de sujeción y si podemos cambiar el color.'}</p>
          <h2>Entrega en Costa Rica</h2>
          <p>Indicá tu localidad y para qué fecha lo necesitás. Te confirmamos el plazo y el costo del envío antes de tomar tu pedido.</p>
          {product.available && (
            <div className="piece-actions">
              <CartQuantity product={product} />
              <WhatsAppOrderLink productName={title} label={roses ? 'Cotizar mis rosas' : 'Pedir por WhatsApp'} />
            </div>
          )}
        </div>
      </div>
      <h2>{roses ? 'Ideas para tu arreglo' : 'El broche en la solapa'}</h2>
      <div className="piece-examples">
        {examples.map((item) => (
          <Link key={item.id} to={'/galeria#' + item.id}>
            <img loading="lazy" src={item.images[0].replace('/gallery/', '/gallery-thumbs/')} alt={galleryAlt(item, 0)} />
            <span className="studio-link">{item.title} →</span>
          </Link>
        ))}
      </div>
      <Link className="studio-link" to="/catalogo">← Volver al catálogo</Link>
    </article>
  )
}
