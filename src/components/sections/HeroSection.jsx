import { ArrowDownRight, ArrowUpRight, Sparkles } from 'lucide-react';
import Aurora from '../reactbits/Aurora';
import BlurText from '../reactbits/BlurText';
import ShinyText from '../reactbits/ShinyText';
import GlassSurface from '../reactbits/GlassSurface';
import TiltedCard from '../reactbits/TiltedCard';
import { BRAND_DATA } from '../../data/siteContent';

export function HeroSection() {
  return (
    <section id="inicio" className="hero-stage">
      {/* WebGL2 Aurora Shader + Real Architectural Photography */}
      <div className="hero-backdrop-layers" aria-hidden="true">
        <img src="images/hero-door.jpg" alt="" className="hero-door-bg" />
        <div className="hero-aurora-layer">
          <Aurora
            colorStops={['#3d1e0d', '#c87d4b', '#754020']}
            amplitude={1.1}
            blend={0.55}
            speed={0.85}
            glow={0.65}
            mouseInteraction={true}
          />
        </div>
        <div className="hero-vignette" />
      </div>

      <div className="container hero-grid">
        <div className="hero-left">
          <div className="shiny-pill">
            <Sparkles size={13} color="#e5a579" aria-hidden="true" />
            <ShinyText
              text="Fábrica Directa • Bella Vista"
              color="#b5b1a8"
              shineColor="#ffe2c8"
              speed={2.4}
            />
          </div>

          <h1 className="hero-blur-heading">
            <BlurText
              text="Aberturas de autor que definen tu arquitectura"
              delay={95}
              animateBy="words"
              direction="top"
            />
          </h1>

          <p className="hero-subtitle">
            Fabricamos portadas de ingreso en madera maciza, modelos bastonados, puerta y media,
            arcos de medio punto, ventanas en madera y aluminio, portones y frentes de placard.
          </p>

          <div className="hero-cta-group">
            <a href="#catalogo" className="uiverse-btn uiverse-btn-glow">
              <span>Explorar Catálogo</span>
              <ArrowDownRight size={16} aria-hidden="true" />
            </a>

            <a
              href={BRAND_DATA.links.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="uiverse-btn uiverse-btn-frosted"
            >
              <span>Ver Obras en Instagram</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="hero-right">
          <TiltedCard
            imageSrc="images/hero-door.jpg"
            altText="Portada Bastonada Imperial en madera maciza Extraporch"
            captionText="Portada Bastonada • Madera Maciza"
            containerHeight="340px"
            containerWidth="100%"
            imageHeight="340px"
            imageWidth="100%"
            rotateAmplitude={10}
            scaleOnHover={1.03}
            showTooltip={false}
            flipOnClick={false}
            displayOverlayContent={true}
            overlayContent={
              <div className="catalog-tilted-overlay">
                <span className="mono-meta" style={{ color: 'var(--accent-light)' }}>
                  PORTADA INSIGNIA
                </span>
                <span style={{ fontSize: '0.82rem', fontWeight: 600 }}>Madera Maciza</span>
              </div>
            }
          />

          <GlassSurface
            width="100%"
            height="auto"
            borderRadius={18}
            blur={14}
            backgroundOpacity={0.24}
            refraction={true}
            className="hero-dossier-glass"
          >
            <div className="dossier-item">
              <span>Planta &amp; Showroom</span>
              <strong>Pte. Illia 1945 (Ruta 8)</strong>
            </div>
            <div className="dossier-item">
              <span>Especialidad</span>
              <strong>Madera Maciza &amp; Aluminio</strong>
            </div>
            <div className="dossier-item">
              <span>WhatsApp Directo</span>
              <strong className="tabular">{BRAND_DATA.whatsapp.display}</strong>
            </div>
          </GlassSurface>
        </div>
      </div>
    </section>
  );
}
