import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { galleryOrderedItems as items } from '../data/gallery'
import ViewToggle, { type ViewMode } from '../components/browse/ViewToggle'
import GalleryCard from '../components/GalleryCard'
import GalleryLightbox from '../components/lightbox/GalleryLightbox'
import { track } from '../hooks/useShopEvents'
import Seo from '../components/Seo'
import '../styles/browse-layout.css'

export default function Gallery() {
  const [viewMode, setViewMode] = useState<ViewMode>('grid')
  const [index, setIndex] = useState<number | null>(null)
  const opener = useRef<HTMLElement | null>(null)
  const { hash } = useLocation()

  function openItem(position: number) {
    setIndex(position)
    track('open_gallery_item', 'galeria', items[position].id)
  }

  useEffect(() => {
    const position = items.findIndex((item) => '#' + item.id === hash)
    if (position === -1) return
    const card = document.getElementById(items[position].id)
    card?.scrollIntoView({ block: 'center', behavior: 'instant' })
    opener.current = card?.querySelector('a') ?? null
    openItem(position)
  }, [hash])

  return (
    <>
      <Seo page="gallery" />
      <header className="collection-head container">
        <h1>Galería de flores eternas</h1>
        <p>Elegí una creación para ver sus detalles y pedir una parecida.</p>
      </header>
      <section className="collection-list" data-section="galeria">
        <div className="browse-shell browse-shell--full">
          <div className="browse-products-area">
            <div className="browse-toolbar browse-toolbar--end">
              <ViewToggle value={viewMode} onChange={setViewMode} />
            </div>
            <div className={'browse-grid browse-grid--' + viewMode}>
              {items.map((item, position) => (
                <GalleryCard key={item.id} item={item} onOpen={() => {
                  opener.current = document.getElementById(item.id)?.querySelector('a') ?? null
                  openItem(position)
                }} />
              ))}
            </div>
          </div>
        </div>
      </section>
      {index !== null && (
        <GalleryLightbox key={items[index].id} item={items[index]}
          onClose={() => {
            setIndex(null)
            requestAnimationFrame(() => opener.current?.focus())
          }}
          onPrev={index > 0 ? () => openItem(index - 1) : undefined}
          onNext={index < items.length - 1 ? () => openItem(index + 1) : undefined}
        />
      )}
    </>
  )
}
