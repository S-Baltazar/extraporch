import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import GlassSurface from '../reactbits/GlassSurface';
import SplitText from '../reactbits/SplitText';
import { SPECIFIER_CONFIG, createWhatsAppLink } from '../../data/siteContent';

export function SpecifierSection() {
  const [selectedType, setSelectedType] = useState(SPECIFIER_CONFIG.types[0]);
  const [selectedMaterial, setSelectedMaterial] = useState(SPECIFIER_CONFIG.materials[0]);
  const [selectedFinish, setSelectedFinish] = useState(SPECIFIER_CONFIG.finishes[0]);
  const [selectedSize, setSelectedSize] = useState(SPECIFIER_CONFIG.standardSizes[1]);
  const [clientName, setClientName] = useState('');
  const [customDimension, setCustomDimension] = useState('');
  const [projectZone, setProjectZone] = useState('');

  const effectiveSize = customDimension.trim() || selectedSize;

  const compiledQuote = [
    `Hola Extraporch${clientName.trim() ? `, soy ${clientName.trim()}` : ''}.`,
    'Quiero cotizar la siguiente especificación armada en la web:',
    `• Abertura: ${selectedType}`,
    `• Material: ${selectedMaterial}`,
    `• Terminación: ${selectedFinish}`,
    `• Medida: ${effectiveSize}`,
    projectZone.trim() ? `• Zona / Obra: ${projectZone.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <section id="especificar" className="section-wrap">
      <div className="container">
        <div className="section-header-grid">
          <div className="section-header-left">
            <span className="mono-meta eyebrow-tag">04 / Configurador Rápido</span>
            <SplitText
              text="Personalizá tu abertura en cuatro pasos"
              tag="h2"
              splitType="words"
              textAlign="left"
              duration={0.9}
              delay={45}
              mask={true}
            />
          </div>
          <p className="section-header-right">
            Combiná tipo de abertura, materialidad, estilo de vidrio y medidas para enviar tu ficha
            directa al WhatsApp de planta.
          </p>
        </div>

        <div className="specifier-split">
          <div className="uiverse-card specifier-controls">
            <div>
              <span className="mono-meta" style={{ color: 'var(--accent-light)' }}>
                01. Tipo de Abertura
              </span>
              <div className="chip-row">
                {SPECIFIER_CONFIG.types.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={`glass-chip ${selectedType === item ? 'is-selected' : ''}`}
                    onClick={() => setSelectedType(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="mono-meta" style={{ color: 'var(--accent-light)' }}>
                02. Material Principal
              </span>
              <div className="chip-row">
                {SPECIFIER_CONFIG.materials.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={`glass-chip ${selectedMaterial === item ? 'is-selected' : ''}`}
                    onClick={() => setSelectedMaterial(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="mono-meta" style={{ color: 'var(--accent-light)' }}>
                03. Diseño / Vidrio
              </span>
              <div className="chip-row">
                {SPECIFIER_CONFIG.finishes.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={`glass-chip ${selectedFinish === item ? 'is-selected' : ''}`}
                    onClick={() => setSelectedFinish(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="mono-meta" style={{ color: 'var(--accent-light)' }}>
                04. Medida de Referencia
              </span>
              <div className="chip-row">
                {SPECIFIER_CONFIG.standardSizes.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={`glass-chip tabular ${selectedSize === item ? 'is-selected' : ''}`}
                    onClick={() => setSelectedSize(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Uiverse Floating Glass Inputs */}
            <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1.25rem' }}>
              <span
                className="mono-meta"
                style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '0.85rem' }}
              >
                Datos de Proyecto (Opcional)
              </span>

              <div className="floating-inputs-grid">
                <div className="uiverse-field">
                  <input
                    id="uiverse-name"
                    type="text"
                    className="uiverse-input"
                    placeholder=" "
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                  />
                  <label htmlFor="uiverse-name" className="uiverse-label">
                    Nombre o Estudio
                  </label>
                </div>

                <div className="uiverse-field">
                  <input
                    id="uiverse-dim"
                    type="text"
                    className="uiverse-input tabular"
                    placeholder=" "
                    value={customDimension}
                    onChange={(e) => setCustomDimension(e.target.value)}
                  />
                  <label htmlFor="uiverse-dim" className="uiverse-label">
                    Medida especial (ej. 105 × 220 cm)
                  </label>
                </div>
              </div>

              <div className="uiverse-field" style={{ marginTop: '1rem' }}>
                <input
                  id="uiverse-zone"
                  type="text"
                  className="uiverse-input"
                  placeholder=" "
                  value={projectZone}
                  onChange={(e) => setProjectZone(e.target.value)}
                />
                <label htmlFor="uiverse-zone" className="uiverse-label">
                  Localidad de entrega u obra
                </label>
              </div>
            </div>
          </div>

          <div className="specifier-summary-col">
            <GlassSurface
              width="100%"
              height="auto"
              borderRadius={22}
              blur={16}
              backgroundOpacity={0.32}
              refraction={true}
              className="hero-dossier-glass"
            >
              <span className="mono-meta" style={{ color: 'var(--accent-light)' }}>
                FICHA DE PRESUPUESTO
              </span>
              <h3 style={{ marginBottom: '0.5rem' }}>Resumen de Selección</h3>

              <div className="dossier-item">
                <span>Abertura</span>
                <strong>{selectedType}</strong>
              </div>
              <div className="dossier-item">
                <span>Material</span>
                <strong>{selectedMaterial}</strong>
              </div>
              <div className="dossier-item">
                <span>Terminación</span>
                <strong>{selectedFinish}</strong>
              </div>
              <div className="dossier-item">
                <span>Medida</span>
                <strong className="tabular">{effectiveSize}</strong>
              </div>
              {projectZone.trim() && (
                <div className="dossier-item">
                  <span>Ubicación</span>
                  <strong>{projectZone.trim()}</strong>
                </div>
              )}

              <a
                href={createWhatsAppLink(compiledQuote)}
                target="_blank"
                rel="noopener noreferrer"
                className="uiverse-btn uiverse-btn-glow"
                style={{ width: '100%', marginTop: '0.75rem' }}
              >
                <span>Solicitar Presupuesto por WhatsApp</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </GlassSurface>
          </div>
        </div>
      </div>
    </section>
  );
}
