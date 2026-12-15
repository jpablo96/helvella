import { Link } from 'react-router-dom'
import { getWhatsAppCustomOrderUrl } from '../../data/contact'
import ExternalLink from '../ExternalLink'
import ArrowIcon from '../icons/ArrowIcon'
import WhatsAppIcon from '../icons/WhatsAppIcon'

export default function HomeHero() {
  return (
    <section className="studio-hero container" data-section="portada">
      <div className="studio-copy">
        <h1>
          <span className="studio-label">Flores eternas en Costa Rica</span>
          Flores que el tiempo <em>no marchita</em>
        </h1>
        <p>Elegí las flores y los colores. Armamos tu arreglo a mano con limpiapipas y lo enviamos a cualquier parte de Costa Rica.</p>
        <div className="studio-actions">
          <Link className="btn btn-primary" to="/catalogo">
            Ver catálogo y precios <ArrowIcon />
          </Link>
          <ExternalLink className="studio-link" href={getWhatsAppCustomOrderUrl()}>
            <WhatsAppIcon size={18} /> Cotizar un arreglo por WhatsApp
          </ExternalLink>
        </div>
      </div>
      <figure className="studio-photo">
        <img src="/gallery/post1/post1.webp" width="1081" height="1351"
          srcSet="/gallery-thumbs/post1/post1.webp 540w, /portada.webp 800w, /gallery/post1/post1.webp 1081w"
          sizes="(max-width: 680px) min(90vw, 20rem, max(12rem, 34svh)), min(43vw, 32rem, max(19rem, 54svh))"
          fetchPriority="high"
          alt="Arreglo de tres rosas rojo vino y una blanca de limpiapipas en un florero gris" />
      </figure>
    </section>
  )
}
