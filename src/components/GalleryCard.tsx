import { Link } from 'react-router-dom'
import { galleryAlt, galleryCardSrcSet, type GalleryItem } from '../data/gallery'
import ExpandIcon from './icons/ExpandIcon'
import GalleryImage from './GalleryImage'

interface GalleryCardProps {
  item: GalleryItem
  onOpen?: () => void
  /** Static, non-interactive card used in the home preview. */
  preview?: boolean
}

// Width the card photo is shown at. Browsers that support `auto` measure the lazy image
// themselves; the rest use the estimate: the home preview is full width on phones, the gallery
// grid has two columns there, and both are about a quarter of the page on larger screens.
const PREVIEW_SIZES = 'auto, (max-width: 768px) min(100vw, 24rem), (max-width: 950px) 50vw, 25vw'
const GRID_SIZES = 'auto, (max-width: 768px) 50vw, 25vw'

export default function GalleryCard({ item, onOpen, preview = false }: GalleryCardProps) {
  const imageCount = item.images.length
  const cover = item.images[0]

  const media = (
    <div className="gallery-card-media">
      <GalleryImage
        image={cover}
        srcSet={cover && galleryCardSrcSet(cover)}
        sizes={preview ? PREVIEW_SIZES : GRID_SIZES}
        color={item.color}
        title={galleryAlt(item, 0)}
        illustration={item.illustration}
        imageClassName="gallery-photo--card"
      />
      {!preview && imageCount > 1 && (
        <span className="gallery-card-count glass-chip" aria-hidden="true">
          1 / {imageCount}
        </span>
      )}
      {!preview && (
        <span className="card-expand glass-chip" aria-hidden="true">
          <ExpandIcon />
        </span>
      )}
    </div>
  )

  const caption = <span className="gallery-title">{item.title}</span>
  return (
    <article className="gallery-card browse-card" id={item.id} data-item={item.id}>
      {preview ? (
        <Link to={'/galeria#' + item.id}>{media}{caption}</Link>
      ) : (
        <a href={cover} className="gallery-card-hitarea"
          onClick={(event) => {
            if (!onOpen || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
            event.preventDefault()
            onOpen()
          }}
          aria-label={'Ver ' + item.title}>
          {media}{caption}
        </a>
      )}
      {!preview && ['post1', 'post24', 'post26'].includes(item.id) &&
        <Link className="gallery-related" to="/catalogo/rosas-eternas">Ver rosas eternas →</Link>}
      {!preview && item.id === 'post14' &&
        <Link className="gallery-related" to="/catalogo/broche-loto-rosa">Ver broche de loto →</Link>}
    </article>
  )
}
