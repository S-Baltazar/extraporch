# 02 — Conceptos de Diseño: Glassmorphism & Estética Moderna

> **Nota sobre referencias:** Los enlaces de [React Bits](https://reactbits.dev/) y [Uiverse](https://uiverse.io/) aportan la base de micro-interacciones, shaders y componentes de vidrio líquido/esmerilado. Como el enlace de Figma corresponde a un feed privado de equipo, se sintetizaron las tendencias más actuales de **Figma Community** para arquitectura, mobiliario y *Liquid Glass / Glassmorphism* 2025–2026.

El desafío central para **Extraporch** es que el *Glassmorphism* no parezca una app genérica de tecnología, sino una extensión digital de la **arquitectura real**: vidrio esmerilado, vidrio acanalado (*fluted glass*), aluminio anodizado, madera maciza cálida y luz ambiental.

---

## Concepto A — "Obsidian & Amber Glass" (Recomendado: Dark Luxury Arquitectónico)

Ideal para transmitir **exclusividad, solidez de fábrica y diseño de autor**. Las puertas de madera y detalles en vidrio destacan muchísimo sobre fondos oscuros con iluminación cálida.

- **Atmósfera:** Fondo carbón profundo (`#0B0C0E`) con orbes de luz difusa en tonos ámbar/nogal (`#C87D4B`) y bronce (`#8C583A`) que atraviesan paneles de vidrio esmerilado.
- **Efecto Glass:** Vidrio oscuro translúcido (`rgba(20, 22, 26, 0.55)`) con `backdrop-filter: blur(20px) saturate(160%)` y borde superior luminoso de `1px` (`rgba(255, 255, 255, 0.14)`).
- **Por qué funciona para Extraporch:** Hace que cada fotografía de puerta bastonada o portada de ingreso brille como una pieza de galería.

### Tokens CSS sugeridos (Concepto A)
```css
:root {
  --bg-primary: #0b0c0e;
  --bg-elevated: #14161a;
  --accent-wood: #c87d4b;       /* Cobre / Madera cálida */
  --accent-wood-glow: rgba(200, 125, 75, 0.28);
  --text-primary: #f5f5f7;
  --text-secondary: #a1a1aa;

  /* Glassmorphism */
  --glass-bg: rgba(255, 255, 255, 0.06);
  --glass-bg-hover: rgba(255, 255, 255, 0.11);
  --glass-border: rgba(255, 255, 255, 0.14);
  --glass-highlight: rgba(255, 255, 255, 0.25);
  --glass-blur: blur(20px) saturate(150%);
  --glass-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
}
```

---

## Concepto B — "Daylight Frosted & Natural Timber" (Light Minimalista Cálido)

Ideal si se busca una sensación **luminosa, hogareña y de arquitectura nórdica/contemporánea**.

- **Atmósfera:** Fondo piedra cálida / lino (`#F4F1EC`) con gradientes suaves en arena y gris aluminio.
- **Efecto Glass:** Vidrio blanco esmerilado (`rgba(255, 255, 255, 0.60)`) con `backdrop-filter: blur(18px)`, bordes blancos nítidos (`rgba(255, 255, 255, 0.85)`) y sombras suaves difusas.
- **Acentos:** Negro grafito (`#18181B`) para tipografía y botones principales + tono roble natural (`#B88456`).
- **Por qué funciona para Extraporch:** Transmite cercanía para familias que están construyendo o remodelando su casa.

---

## Concepto C — "Liquid Bento & Fluted Glass" (Híbrido Modular / Showroom 3D)

Inspirado en el estilo *Apple Liquid Glass* y grillas **Bento** de Figma Community + **React Bits (`GlassSurface` + `MagicBento`)**.

- **Atmósfera:** Combina secciones oscuras en el Hero y Showroom 3D con secciones claras o neutras en el catálogo técnico.
- **Detalle distintivo (Fluted / Reeded Glass):** Uso de overlays CSS con líneas verticales translúcidas que imitan el vidrio repartido o acanalado tan usado en puertas modernas de interior y exterior.
- **Interactividad:** Tarjetas que se inclinan en 3D al pasar el mouse y reflejan un destello especular (*glare*) realista.

---

## Tipografía Recomendada (Google Fonts)

Para lograr un look súper moderno y arquitectónico, se recomienda combinar una fuente display geométrica con una sans-serif ultra legible:

1. **Títulos / Display:** `Plus Jakarta Sans` (Weights 600, 700, 800) o `Syne` (para un toque más vanguardista).
2. **Cuerpo / UI / Especificaciones:** `Inter` o `DM Sans` (Weights 400, 500, 600).
3. **Detalles técnicos / Medidas:** `JetBrains Mono` (para dimensiones como `90 x 205 cm`, espesores o códigos de modelo).

---

## Reglas de Oro del Glassmorphism Moderno (2025–2026)

1. **Siempre debe haber algo detrás del vidrio:** Un panel glass necesita gradientes, luces o fotografías detrás para que el `backdrop-filter: blur()` sea visible y elegante.
2. **Borde direccional de luz:** Usar bordes sutiles (`1px solid rgba(255,255,255,0.15)`) y un brillo ligeramente mayor en el borde superior para simular grosor real de vidrio.
3. **Contraste garantizado:** Nunca sacrificar legibilidad del texto sobre el vidrio; usar capas de contraste suficiente.
4. **Rendimiento en móviles:** En pantallas pequeñas o dispositivos con `prefers-reduced-motion`, reducir el radio de `blur` (de `24px` a `10px`) para mantener 60 FPS fluidos.
