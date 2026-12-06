# 04 — Arquitectura de la Web y Wireframe Estructural

Estructura propuesta de una **Landing Page + Catálogo Interactivo** de alta conversión para **Extraporch**, diseñada para funcionar fluidamente en escritorio y dispositivos móviles.

---

## Mapa de Secciones (Flujo de Navegación)

```text
[1. Navbar Flotante Glass]  (Logo | Líneas | Configurador | Showroom | CTA WhatsApp)
           │
[2. Hero Inmersivo]         (Fondo Aurora/Silk + Foto Puerta Hero + Tarjeta Glass + CTAs)
           │
[3. Bento Grid Categorías]  (Puertas Exterior | Puertas Interior | Ventanas | Portones | Placards)
           │
[4. Catálogo Destacado 3D]  (Filtros Glass + SpotlightCard / TiltedCard + Botón "Cotizar modelo")
           │
[5. Simulador Visual]       (Elegí Tipo + Material Madera/Aluminio + Vidrio -> Presupuesto WhatsApp)
           │
[6. Fábrica & Instagram]    (Por qué elegir Extraporch + Galería vinculada a @fabricadepuertasextraporch)
           │
[7. Ubicación y Contacto]   (Mapa Google Maps Ruta 8 Bella Vista + Horarios + Teléfonos + Formulario)
           │
[8. Footer Minimal Glass]   (Resumen de marca, links rápidos y derechos)
```

---

## Detalle por Sección

### 1. Navbar Flotante (`GlassSurface`)
- Posición fija superior con margen (`top: 16px`), bordes redondeados (`pill`) y efecto glass esmerilado.
- Enlaces: `Catálogo`, `Personalizar`, `Fábrica`, `Ubicación`.
- Botón destacado derecho: **"Cotizar por WhatsApp"** (`+54 11 5094-6975`).

### 2. Hero Section ("La primera impresión de tu hogar")
- **Fondo:** Shader sutil (`Aurora` / `Silk` en tonos oscuros y ámbar) + fotografía arquitectónica de portada de ingreso en alta resolución.
- **Contenido en tarjeta Glass:**
  - Badge `ShinyText`: `Fábrica Directa • Bella Vista, Buenos Aires`
  - Título `BlurText`: **Puertas y Aberturas con Diseño Arquitectónico**
  - Subtítulo: Fabricación en madera y aluminio. Portadas de ingreso, puertas bastonadas, medio punto, ventanas y portones a medida.
  - Botones: `Explorar Catálogo` (glass primario) y `Visitar Showroom` (glass secundario).

### 3. Bento Grid de Categorías (`MagicBento`)
Grilla asimétrica moderna de 5 bloques principales:
1. **Puertas de Exterior / Ingreso** (Bloque grande: de abrir, puerta y media, bastonadas, medio punto).
2. **Puertas de Interior** (Diseños modernos y clásicos).
3. **Ventanas** (Madera maciza y aluminio).
4. **Portones** (Para frentes residenciales).
5. **Frentes de Placard** (Soluciones a medida).

### 4. Catálogo Interactivo (`SpotlightCard` + `TiltedCard`)
- **Pills de filtro Glass** estilo Uiverse (`Todas`, `Ingreso`, `Interior`, `Ventanas`, `Portones`, `Placards`).
- Cada tarjeta muestra: imagen del modelo, nombre, material/terminación, medidas de referencia y botón **"Consultar este modelo"** que abre WhatsApp con el mensaje prearmado del producto.

### 5. Configurador / Cotizador Visual Rápido
Un panel glassmorphic dividido en 2 columnas:
- **Izquierda:** Selector interactivo de pasos (1. Tipo de abertura, 2. Material: Madera / Aluminio, 3. Estilo/Vidrio: Ciega, Vidrio Repartido, Esmerilado, Medio Punto, 4. Medida aproximada).
- **Derecha:** Tarjeta resumen glass en tiempo real con botón para enviar esa especificación exacta por WhatsApp o por el formulario backend (`/api/` de Express).

### 6. Fábrica en Bella Vista & Comunidad Instagram
- Destacar los diferenciales: fabricación propia, asesoramiento personalizado y variedad de maderas y aluminio.
- Bloque visual conectado a `@fabricadepuertasextraporch` invitando a ver obras reales entregadas.

### 7. Ubicación (Google Maps) y Contacto Directo
- **Mapa embebido** apuntando a **Pte. Illia 1945 (Ruta 8), Bella Vista, Buenos Aires**.
- **Tarjeta Glass de Contacto** con:
  - Horarios: Lun a Vie `9:00–12:00 / 14:00–18:00` | Sáb `9:00–13:00`.
  - Teléfonos: `011 4666-7281` / `011 4668-2590`.
  - WhatsApp: `+54 11 5094-6975`.
  - Email: `info@extra-porch.com.ar`.
  - Botón directo **"Cómo llegar en Google Maps"**.

---

## Próximos Pasos Sugeridos

1. **Confirmar concepto visual:** Elegir entre **Concepto A (Dark Obsidian & Amber Glass)**, **Concepto B (Daylight Frosted)** o **Concepto C (Híbrido Bento)**.
2. **Recopilar fotos reales:** Seleccionar 8–12 fotos de alta calidad de `@fabricadepuertasextraporch` para el Hero y las categorías.
3. **Implementar en `src/`:** Instalar `lucide-react` / `framer-motion`, configurar los tokens glass en `src/index.css` y construir las secciones en React.
