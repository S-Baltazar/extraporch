import { ArrowUpRight } from 'lucide-react';
import CircularGallery from '../reactbits/CircularGallery';
import SplitText from '../reactbits/SplitText';
import { BRAND_DATA, SHOWCASE_WORKS } from '../../data/siteContent';

export function WorksShowcase() {
  const galleryItems = [
    ...SHOWCASE_WORKS,
    ...SHOWCASE_WORKS,
  ].map((work) => ({
    image: work.image,
    text: work.title,
    description: `${work.material} — ${work.summary}`,
  }));

  return (
    <section id="obras" className="section-wrap">
      <div className="container">
        <div className="section-header-grid">
          <div className="section-header-left">
            <span className="mono-meta eyebrow-tag">02 / Galería Interactiva 3D</span>
            <SplitText
              text="Obras reales y terminaciones en madera y aluminio"
              tag="h2"
              splitType="words"
              textAlign="left"
              duration={0.9}
              delay={45}
              mask={true}
            />
          </div>
          <div className="section-header-right">
            <p style={{ marginBottom: '1rem' }}>
              Arrastrá o desplazá la galería curva 3D para explorar los modelos y hacé clic en
              cualquier pieza para ampliar su detalle constructivo.
            </p>
            <a
              href={BRAND_DATA.links.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="uiverse-btn uiverse-btn-frosted"
            >
              <span>Ver más en {BRAND_DATA.links.instagramHandle}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="gallery-stage-box">
          <CircularGallery
            items={galleryItems}
            bend={2.5}
            textColor="#f6f4f0"
            borderRadius={0.05}
            font="600 24px Bricolage Grotesque"
            wave={0.85}
            scrollEase={0.06}
          />
        </div>
      </div>
    </section>
  );
}
