import { ArrowUpRight } from 'lucide-react';
import SpotlightCard from '../reactbits/SpotlightCard';
import TiltedCard from '../reactbits/TiltedCard';
import SplitText from '../reactbits/SplitText';
import {
  CATALOG_FILTERS,
  CATALOG_PRODUCTS,
  createWhatsAppLink,
} from '../../data/siteContent';

export function CatalogSection({ activeCategory, onSelectCategory }) {
  const visibleProducts =
    activeCategory === 'todas'
      ? CATALOG_PRODUCTS
      : CATALOG_PRODUCTS.filter((item) => item.category === activeCategory);

  return (
    <section id="catalogo" className="section-wrap">
      <div className="container">
        <div className="section-header-grid">
          <div className="section-header-left">
            <span className="mono-meta eyebrow-tag">03 / Catálogo de Planta</span>
            <SplitText
              text="Modelos insignia y desarrollos a medida"
              tag="h2"
              splitType="words"
              textAlign="left"
              duration={0.9}
              delay={45}
              mask={true}
            />
          </div>
          <p className="section-header-right">
            Filtrá por categoría constructiva y solicitá cotización directa por WhatsApp con el
            modelo preseleccionado.
          </p>
        </div>

        <div className="catalog-filters" role="tablist" aria-label="Filtrar catálogo">
          {CATALOG_FILTERS.map((filter) => (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === filter.id}
              className={`filter-pill-btn ${activeCategory === filter.id ? 'is-active' : ''}`}
              onClick={() => onSelectCategory(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="catalog-cards-grid">
          {visibleProducts.map((product) => {
            const quoteHref = createWhatsAppLink(
              `Hola Extraporch, quisiera consultar precio y disponibilidad de: ${product.name} (${product.code} — ${product.material}).`
            );

            return (
              <SpotlightCard
                key={product.id}
                className="catalog-spot-card"
                spotlightColor="rgba(229, 165, 121, 0.25)"
                borderGlow={0.75}
                flare={true}
                theme="dark"
              >
                {product.featured ? (
                  <div style={{ marginBottom: '1rem' }}>
                    <TiltedCard
                      imageSrc={product.image}
                      altText={product.alt}
                      captionText={product.name}
                      containerHeight="230px"
                      containerWidth="100%"
                      imageHeight="230px"
                      imageWidth="100%"
                      rotateAmplitude={10}
                      scaleOnHover={1.04}
                      showTooltip={false}
                      flipOnClick={false}
                      displayOverlayContent={true}
                      overlayContent={
                        <div className="catalog-tilted-overlay">
                          <span className="mono-meta" style={{ color: 'var(--accent-light)' }}>
                            {product.code}
                          </span>
                          <span className="mono-meta">3D INSIGNIA</span>
                        </div>
                      }
                    />
                  </div>
                ) : (
                  <div className="catalog-photo-box">
                    <img src={product.image} alt={product.alt} loading="lazy" />
                  </div>
                )}

                {!product.featured && (
                  <span
                    className="mono-meta"
                    style={{ color: 'var(--accent-light)', marginBottom: '0.35rem' }}
                  >
                    {product.code}
                  </span>
                )}

                <h3 style={{ marginBottom: '0.45rem' }}>{product.name}</h3>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                  {product.description}
                </p>

                <div className="catalog-meta-lines">
                  <span>Material: {product.material}</span>
                  <span className="mono-meta" style={{ color: 'var(--text-primary)' }}>
                    Medidas: {product.dimensions}
                  </span>
                </div>

                <a
                  href={quoteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="uiverse-btn uiverse-btn-frosted"
                  style={{ width: '100%' }}
                >
                  <span>Consultar este Modelo</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
