import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import GlassSurface from '../reactbits/GlassSurface';
import { BRAND_DATA, NAV_ITEMS, createWhatsAppLink } from '../../data/siteContent';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const whatsappUrl = createWhatsAppLink(
    'Hola Extraporch, me gustaría consultar por aberturas y solicitar asesoramiento.'
  );

  return (
    <header className="navbar-fixed">
      <div className="navbar-shell">
        <GlassSurface
          width="100%"
          height={64}
          borderRadius={999}
          blur={14}
          opacity={0.92}
          backgroundOpacity={0.28}
          refraction={true}
          className="navbar-glass-pill"
        >
          <a href="#inicio" className="brand-lockup" aria-label="Extraporch — Ir al inicio">
            <span className="brand-mark" aria-hidden="true">
              <span />
              <span />
            </span>
            <span className="brand-title">{BRAND_DATA.name}</span>
          </a>

          <nav className="nav-links-row" aria-label="Navegación principal">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-right">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="uiverse-btn uiverse-btn-glow nav-desktop-cta"
              style={{ minHeight: '42px', padding: '0.55rem 1.2rem' }}
            >
              <span>Cotizar</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>

            <button
              type="button"
              className="mobile-toggle"
              aria-expanded={mobileOpen}
              aria-controls="mobile-glass-drawer"
              aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </GlassSurface>

        {mobileOpen && (
          <nav
            id="mobile-glass-drawer"
            className="uiverse-card mobile-glass-menu"
            aria-label="Menú móvil"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="mobile-nav-item"
                onClick={() => setMobileOpen(false)}
              >
                <span>{item.label}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ))}

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="uiverse-btn uiverse-btn-glow"
              style={{ width: '100%', marginTop: '0.5rem' }}
              onClick={() => setMobileOpen(false)}
            >
              <span>WhatsApp ({BRAND_DATA.whatsapp.display})</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
