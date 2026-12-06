import MagicBento from '../reactbits/MagicBento';
import SplitText from '../reactbits/SplitText';
import { BENTO_LINES } from '../../data/siteContent';

export function CollectionBento({ onSelectCategory }) {
  const bentoItems = [
    {
      id: BENTO_LINES[0].id,
      label: `${BENTO_LINES[0].index} • ${BENTO_LINES[0].specs}`,
      title: BENTO_LINES[0].title,
      description: BENTO_LINES[0].description,
      image: BENTO_LINES[0].image,
      colSpan: 2,
      rowSpan: 2,
    },
    {
      id: BENTO_LINES[1].id,
      label: `${BENTO_LINES[1].index} • ${BENTO_LINES[1].specs}`,
      title: BENTO_LINES[1].title,
      description: BENTO_LINES[1].description,
      image: BENTO_LINES[1].image,
      colSpan: 2,
      rowSpan: 1,
    },
    {
      id: BENTO_LINES[2].id,
      label: `${BENTO_LINES[2].index} • ${BENTO_LINES[2].specs}`,
      title: BENTO_LINES[2].title,
      description: BENTO_LINES[2].description,
      image: BENTO_LINES[2].image,
      colSpan: 1,
      rowSpan: 1,
    },
    {
      id: BENTO_LINES[3].id,
      label: `${BENTO_LINES[3].index} • ${BENTO_LINES[3].specs}`,
      title: BENTO_LINES[3].title,
      description: BENTO_LINES[3].description,
      image: BENTO_LINES[3].image,
      colSpan: 1,
      rowSpan: 1,
    },
    {
      id: BENTO_LINES[4].id,
      label: `${BENTO_LINES[4].index} • ${BENTO_LINES[4].specs}`,
      title: BENTO_LINES[4].title,
      description: BENTO_LINES[4].description,
      image: BENTO_LINES[4].image,
      colSpan: 4,
      rowSpan: 1,
    },
  ];

  return (
    <section id="coleccion" className="section-wrap">
      <div className="container">
        <div className="section-header-grid">
          <div className="section-header-left">
            <span className="mono-meta eyebrow-tag">01 / Líneas de Fabricación</span>
            <SplitText
              text="Cinco familias constructivas en planta"
              tag="h2"
              splitType="words"
              textAlign="left"
              duration={0.9}
              delay={45}
              mask={true}
            />
          </div>
          <p className="section-header-right">
            Hacé clic en cualquiera de las cinco categorías interactivas para filtrar el catálogo y
            consultar medidas estándar o desarrollos especiales.
          </p>
        </div>

        <MagicBento
          items={bentoItems}
          columns={4}
          rowHeight={225}
          gap={16}
          radius={20}
          theme="dark"
          glowColor="200, 125, 75"
          textAutoHide={false}
          enableBorderGlow={true}
          enableSpotlight={true}
          enableStars={true}
          enableTilt={true}
          clickEffect={true}
          className="extraporch-bento"
          onItemClick={(entry) => {
            if (entry?.id) onSelectCategory(entry.id);
          }}
        />
      </div>
    </section>
  );
}
