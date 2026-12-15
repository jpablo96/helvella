import { useState } from 'react'
import type { FloresEternasSubcategory } from '../data/catalog'
import BrowseEmpty from '../components/browse/BrowseEmpty'
import BrowseFilterDrawer from '../components/browse/BrowseFilterDrawer'
import BrowsePagination from '../components/browse/BrowsePagination'
import CatalogFilters from '../components/browse/CatalogFilters'
import { Link } from 'react-router-dom'
import { PAGES, catalogLead } from '../data/seo'
import CustomOrderNotice from '../components/browse/CustomOrderNotice'
import ViewToggle, { type ViewMode } from '../components/browse/ViewToggle'
import ProductCard from '../components/ProductCard'
import Seo from '../components/Seo'
import { useCatalogFilters } from '../hooks/useCatalogFilters'
import { useFilterDrawer } from '../hooks/useFilterDrawer'
import { usePagination } from '../hooks/usePagination'
import '../styles/browse-layout.css'

export default function Catalog() {
  const filters = useCatalogFilters()
  const drawer = useFilterDrawer()
  // Show the whole catalog on one page so every product is in the pre-rendered HTML.
  const pagination = usePagination(filters.filteredProducts, 60)
  const [viewMode, setViewMode] = useState<ViewMode>('grid')

  const handleSubcategoryChange = (subcategory: FloresEternasSubcategory) => {
    filters.selectSubcategory(subcategory)
    drawer.close()
  }

  const filtersPanel = (
    <CatalogFilters
      subcategories={filters.subcategories}
      counts={filters.subcategoryCounts}
      activeSubcategory={filters.activeSubcategory}
      onSubcategoryChange={handleSubcategoryChange}
    />
  )

  return (
    <>
      <Seo page="catalog" />
      <header className="collection-head container">
        <h1>Catálogo de flores eternas</h1>
        <p>Agregá tus favoritos al carrito y enviá el pedido por WhatsApp. {catalogLead}</p>
        <Link className="studio-link" to={PAGES.roses.path}>Ver arreglos de rosas eternas →</Link>
      </header>

      <section className="collection-list" data-section="catalogo">
        <div className="browse-shell">
          <aside className="browse-sidebar" aria-label="Filtros de catálogo">
            <h2 className="browse-sidebar-title label-caps">Filtros</h2>
            {filtersPanel}
          </aside>

          <BrowseFilterDrawer
            id="catalog-filter-drawer"
            label="Filtros de catálogo"
            isOpen={drawer.isOpen}
            onOpen={drawer.open}
            onClose={drawer.close}
            activeFilterCount={filters.activeFilterCount}
            toolbar={
              <div className="browse-toolbar browse-toolbar--end">
                <ViewToggle value={viewMode} onChange={setViewMode} />
              </div>
            }
          >
            {filtersPanel}
          </BrowseFilterDrawer>

          <div className="browse-products-area">
            {pagination.totalItems > 0 ? (
              <>
                <div className={`browse-grid browse-grid--${viewMode}`}>
                  {pagination.pageItems.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
                <CustomOrderNotice />
                <BrowsePagination pagination={pagination} />
              </>
            ) : (
              <BrowseEmpty
                title="Muy pronto"
                message="Todavía no hay productos en este filtro, pero podemos hacer lo que nos pidas: escribinos por WhatsApp."
              />
            )}
          </div>
        </div>
      </section>

    </>
  )
}
