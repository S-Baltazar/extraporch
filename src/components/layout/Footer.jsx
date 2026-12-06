import { ArrowUpRight } from 'lucide-react';
import { BENTO_LINES, BRAND_DATA, NAV_ITEMS, createWhatsAppLink } from '../../data/siteContent';

export function Footer({ onSelectCategory }) {
  const waHref = createWhatsAppLink(
    'Hola Extraporch, me comunico desde el sitio web para realizar una consulta.'
  );

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-cols">
          <div>
            <div className="brand-title" style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>
              {BRAND_DATA.name}
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', maxWidth: '36ch' }}>
              {BRAND_DATA.legalSubtitle}. Puertas de madera maciza, portadas bastonadas, ventanas
              en madera y aluminio, portones y frentes de placard en Bella Vista.
            </p>
            <p className="mono-meta" style={{ color: 'var(--text-muted)', marginTop: '1.1rem' }}>
              {BRAND_DATA.address}
            </p>
          </div>

          <div>
            <h2 className="footer-heading">Navegación</h2>
            <ul className="footer-list">
              <li>
                <a href="#inicio">Inicio</a>
              </li>
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Líneas</h2>
            <ul className="footer-list">
              {BENTO_LINES.map((line) => (
                <li key={line.id}>
                  <a href="#catalogo" onClick={() => onSelectCategory(line.id)}>
                    {line.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Canales Oficiales</h2>
            <ul className="footer-list">
              <li>
                <a
                  href={BRAND_DATA.links.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Instagram ({BRAND_DATA.links.instagramHandle})</span>
                  <ArrowUpRight size={14} style={{ marginLeft: '4px' }} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={BRAND_DATA.links.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Google Maps — Fábrica Extraporch</span>
                  <ArrowUpRight size={14} style={{ marginLeft: '4px' }} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={BRAND_DATA.links.referenceSiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{BRAND_DATA.links.referenceSiteDisplay}</span>
                  <ArrowUpRight size={14} style={{ marginLeft: '4px' }} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={waHref} target="_blank" rel="noopener noreferrer" className="tabular">
                  WhatsApp: {BRAND_DATA.whatsapp.display}
                </a>
              </li>
              <li>
                <a href={BRAND_DATA.email.href}>{BRAND_DATA.email.display}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bar">
          <span>
            © {new Date().getFullYear()} {BRAND_DATA.name} — {BRAND_DATA.legalSubtitle}
          </span>
          <span className="mono-meta">
            {BRAND_DATA.phones.map((p) => p.display).join(' • ')}
          </span>
        </div>
      </div>
    </footer>
  );
}
