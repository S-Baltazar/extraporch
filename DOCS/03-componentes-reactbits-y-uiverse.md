# 03 — Componentes de React Bits y Uiverse.io para Extraporch

El proyecto ya cuenta con **React 19 + Vite** (`package.json`), lo que permite integrar directamente los componentes de **React Bits** (`reactbits.dev`) y los estilos CSS/Tailwind de **Uiverse** (`uiverse.io`) sin depender de librerías pesadas.

---

## 1. Mapa de Componentes de React Bits (`reactbits.dev`)

| Sección de la Web | Componente React Bits | Cómo aplicarlo en Extraporch |
| :--- | :--- | :--- |
| **Fondo del Hero** | `Aurora` o `Silk` | Fondo animado fluido en tonos oscuros + destellos cálidos ámbar/madera que respira detrás de las tarjetas glass. |
| **Navbar Flotante** | `GlassSurface` | Barra de navegación superior flotante en forma de píldora con distorsión de vidrio líquido al hacer scroll. |
| **Títulos Hero** | `BlurText` / `SplitText` | Entrada cinematográfica de titulares como *"Aberturas que definen tu arquitectura"*. |
| **Categorías de Producto** | `MagicBento` | Grilla Bento interactiva (Puertas de Exterior, Interior, Ventanas, Portones, Placards) con iluminación de bordes al seguir el cursor. |
| **Tarjetas de Modelos** | `SpotlightCard` | Cada puerta o ventana tiene un foco de luz suave que sigue al puntero del usuario, resaltando el vidrio y los detalles. |
| **Puertas Insignia** | `TiltedCard` | Tarjetas con inclinación 3D realista y efecto *glare* para mostrar los modelos más pedidos (ej. Portada Bastonada, Puerta y Media). |
| **Galería de Obras** | `CircularGallery` o `FlowingMenu` | Recorrido interactivo por trabajos terminados y tipos de madera/aluminio. |
| **Badges / Destacados** | `ShinyText` | Brillo metálico sutil en etiquetas como *"Fábrica Directa — Bella Vista"* o *"A Medida"*. |

---

## 2. Patrones UI de Uiverse.io (`uiverse.io`)

De Uiverse se extraen micro-componentes de UI pura en CSS para botones, tarjetas glass, inputs y badges:

### A. Tarjeta Glassmorphism Base (CSS listo para `src/index.css`)
```css
.glass-card {
  position: relative;
  background: rgba(255, 255, 255, 0.06);
  backdrop-filter: blur(20px) saturate(150%);
  -webkit-backdrop-filter: blur(20px) saturate(150%);
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-top-color: rgba(255, 255, 255, 0.28);
  border-radius: 20px;
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.35);
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
              background 0.3s ease,
              border-color 0.3s ease;
}

.glass-card:hover {
  transform: translateY(-4px);
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(200, 125, 75, 0.45);
}
```

### B. Botón Glass con Glow Cálido (Estilo Uiverse para CTA Principal)
```css
.glass-btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.85rem 1.6rem;
  border-radius: 9999px;
  color: #ffffff;
  font-weight: 600;
  background: linear-gradient(135deg, rgba(200, 125, 75, 0.85), rgba(140, 88, 58, 0.75));
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.28);
  box-shadow: 0 8px 28px rgba(200, 125, 75, 0.32);
  cursor: pointer;
  transition: all 0.25s ease;
}

.glass-btn-primary:hover {
  transform: translateY(-2px) scale(1.02);
  box-shadow: 0 12px 36px rgba(200, 125, 75, 0.5);
}
```

### C. Efecto Vidrio Acanalado / *Fluted Glass* (Diferencial Arquitectónico)
Ideal para fondos de banners o separadores que remiten a puertas con vidrio repartido:
```css
.fluted-glass-overlay {
  background-image: repeating-linear-gradient(
    90deg,
    rgba(255, 255, 255, 0.04) 0px,
    rgba(255, 255, 255, 0.04) 8px,
    rgba(0, 0, 0, 0.12) 8px,
    rgba(0, 0, 0, 0.12) 10px
  );
  backdrop-filter: blur(14px);
}
```

---

## 3. Dependencias ligeras recomendadas al implementar

Cuando pasemos a la fase de código, podemos sumar únicamente lo necesario:
- `lucide-react` para iconografía limpia y arquitectónica.
- `framer-motion` (o `motion`) si se utilizan los componentes de **React Bits** que requieren física/animación de resortes.
- Componentes copiados directamente de `reactbits.dev` en `src/components/reactbits/`.
