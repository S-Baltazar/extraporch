import { ArrowUpRight, Clock, Globe, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import Silk from '../reactbits/Silk';
import SplitText from '../reactbits/SplitText';
import { BRAND_DATA, createWhatsAppLink } from '../../data/siteContent';

export function ShowroomSection() {
  const waDirect = createWhatsAppLink(
    'Hola Extraporch, quisiera coordinar una visita al showroom de Ruta 8 en Bella Vista.'
  );

  return (
    <section id="showroom" className="section-wrap silk-showroom-section">
      {/* WebGL2 Silk Satin Background for Showroom as specified in enlaces.md */}
      <div className="silk-bg-layer" aria-hidden="true">
        <Silk
          speed={3.5}
          scale={1.1}
          color="#26160c"
          sheenColor="#e5a579"
          noiseIntensity={1.2}
          mouseInteraction={true}
          clickRipple={true}
        />
      </div>

      <div className="container showroom-content">
        <div className="section-header-grid">
          <div className="section-header-left">
            <span className="mono-meta eyebrow-tag">05 / Fábrica &amp; Showroom</span>
            <SplitText
              text="Atención directa sobre Ruta 8 en Bella Vista"
              tag="h2"
              splitType="words"
              textAlign="left"
              duration={0.9}
              delay={45}
              mask={true}
            />
          </div>
          <p className="section-header-right">
            Visitanos en planta para apreciar el espesor de las maderas, herrajes y terminaciones, o
            comunicate directo con nuestro equipo.
          </p>
        </div>

        <div className="showroom-split">
          <div className="uiverse-card showroom-card">
            <div className="contact-rows">
              <div className="contact-entry">
                <div className="contact-badge-icon" aria-hidden="true">
                  <MapPin size={17} />
                </div>
                <div>
                  <div className="mono-meta" style={{ color: 'var(--text-muted)' }}>
                    Dirección de Planta
                  </div>
                  <strong style={{ display: 'block', marginTop: '2px' }}>
                    {BRAND_DATA.address}
                  </strong>
                </div>
              </div>

              <div className="contact-entry">
                <div className="contact-badge-icon" aria-hidden="true">
                  <Clock size={17} />
                </div>
                <div>
                  <div className="mono-meta" style={{ color: 'var(--text-muted)' }}>
                    Horarios de Atención
                  </div>
                  <p className="tabular" style={{ fontSize: 'var(--text-sm)', marginTop: '2px' }}>
                    {BRAND_DATA.schedule.weekdays}
                    <br />
                    {BRAND_DATA.schedule.saturday}
                  </p>
                </div>
              </div>

              <div className="contact-entry">
                <div className="contact-badge-icon" aria-hidden="true">
                  <Phone size={17} />
                </div>
                <div>
                  <div className="mono-meta" style={{ color: 'var(--text-muted)' }}>
                    Teléfonos Fijos
                  </div>
                  <p className="tabular" style={{ fontSize: 'var(--text-sm)', marginTop: '2px' }}>
                    <a href={BRAND_DATA.phones[0].href} className="contact-link">
                      {BRAND_DATA.phones[0].display}
                    </a>{' '}
                    /{' '}
                    <a href={BRAND_DATA.phones[1].href} className="contact-link">
                      {BRAND_DATA.phones[1].display}
                    </a>
                  </p>
                </div>
              </div>

              <div className="contact-entry">
                <div className="contact-badge-icon" aria-hidden="true">
                  <MessageSquare size={17} />
                </div>
                <div>
                  <div className="mono-meta" style={{ color: 'var(--text-muted)' }}>
                    WhatsApp Comercial
                  </div>
                  <p className="tabular" style={{ fontSize: 'var(--text-sm)', marginTop: '2px' }}>
                    <a
                      href={waDirect}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-link"
                    >
                      {BRAND_DATA.whatsapp.display}
                    </a>
                  </p>
                </div>
              </div>

              <div className="contact-entry">
                <div className="contact-badge-icon" aria-hidden="true">
                  <Mail size={17} />
                </div>
                <div>
                  <div className="mono-meta" style={{ color: 'var(--text-muted)' }}>
                    Correo Electrónico
                  </div>
                  <p style={{ fontSize: 'var(--text-sm)', marginTop: '2px' }}>
                    <a href={BRAND_DATA.email.href} className="contact-link">
                      {BRAND_DATA.email.display}
                    </a>
                  </p>
                </div>
              </div>

              <div className="contact-entry">
                <div className="contact-badge-icon" aria-hidden="true">
                  <Globe size={17} />
                </div>
                <div>
                  <div className="mono-meta" style={{ color: 'var(--text-muted)' }}>
                    Canales Digitales
                  </div>
                  <p style={{ fontSize: 'var(--text-sm)', marginTop: '2px' }}>
                    <a
                      href={BRAND_DATA.links.referenceSiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-link"
                    >
                      {BRAND_DATA.links.referenceSiteDisplay}
                    </a>
                    {' • '}
                    <a
                      href={BRAND_DATA.links.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-link"
                    >
                      {BRAND_DATA.links.instagramHandle}
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <a
                href={BRAND_DATA.links.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="uiverse-btn uiverse-btn-glow"
                style={{ flex: '1 1 200px' }}
              >
                <span>Abrir en Google Maps</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>

              <a
                href={BRAND_DATA.links.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="uiverse-btn uiverse-btn-frosted"
                style={{ flex: '1 1 180px' }}
              >
                <span>Instagram Oficial</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="uiverse-card map-glass-card">
            <iframe
              title="Mapa interactivo de Fábrica Extraporch en Pte. Illia 1945, Bella Vista"
              src={BRAND_DATA.links.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
