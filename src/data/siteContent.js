/**
 * Fuente de verdad centralizada de contenidos y enlaces de Extraporch
 * Auditada contra DOCS/enlaces.md y DOCS/01-perfil-marca-y-objetivos.md
 */

export const BRAND_DATA = {
  name: 'EXTRAPORCH',
  legalSubtitle: 'Fábrica de Puertas y Aberturas',
  locationShort: 'BELLA VISTA • RUTA 8',
  address: 'Pte. Illia 1945 (Ruta 8), Bella Vista, Provincia de Buenos Aires',
  phones: [
    { display: '011 4666-7281', href: 'tel:+541146667281' },
    { display: '011 4668-2590', href: 'tel:+541146682590' },
  ],
  whatsapp: {
    display: '+54 11 5094-6975',
    number: '5491150946975',
  },
  email: {
    display: 'info@extra-porch.com.ar',
    href: 'mailto:info@extra-porch.com.ar',
  },
  links: {
    instagramUrl: 'https://www.instagram.com/fabricadepuertasextraporch/?hl=es',
    instagramHandle: '@fabricadepuertasextraporch',
    mapsSearchUrl: 'https://www.google.com/maps?q=fabrica+extraporch+Pte.+Illia+1945+Bella+Vista',
    mapsEmbedUrl:
      'https://www.google.com/maps?q=fabrica+extraporch+Pte.+Illia+1945+Bella+Vista&output=embed',
    referenceSiteUrl: 'http://www.extra-porch.com.ar',
    referenceSiteDisplay: 'www.extra-porch.com.ar',
  },
  schedule: {
    weekdays: 'Lunes a Viernes: 09:00–12:00 y 14:00–18:00 hs',
    saturday: 'Sábados: 09:00–13:00 hs',
  },
};

export function createWhatsAppLink(text) {
  return `https://wa.me/${BRAND_DATA.whatsapp.number}?text=${encodeURIComponent(text)}`;
}

export const NAV_ITEMS = [
  { label: 'Colección', href: '#coleccion' },
  { label: 'Obras', href: '#obras' },
  { label: 'Catálogo', href: '#catalogo' },
  { label: 'Especificador', href: '#especificar' },
  { label: 'Showroom', href: '#showroom' },
];

export const BENTO_LINES = [
  {
    id: 'ingreso',
    index: '01',
    title: 'Portadas de Exterior e Ingreso',
    description:
      'Puertas pivotantes, modelos bastonados en madera maciza, puerta y media y arcos de medio punto.',
    specs: 'MADERA MACIZA • HERRAJES DE SEGURIDAD',
    image: 'images/hero-door.jpg',
    alt: 'Portada pivotante bastonada de madera maciza en fachada residencial',
    spanClass: 'bento-span-7',
  },
  {
    id: 'interior',
    index: '02',
    title: 'Puertas de Interior',
    description:
      'Hojas en madera seleccionada, tableros rebajados y paneles de vidrio acanalado vertical.',
    specs: 'MARCO A MEDIDA • VIDRIO ACANALADO',
    image: 'images/interior-fluted.jpg',
    alt: 'Puerta de interior en madera de roble con paño de vidrio acanalado vertical',
    spanClass: 'bento-span-5',
  },
  {
    id: 'ventanas',
    index: '03',
    title: 'Ventanas Madera & Aluminio',
    description:
      'Cerramientos herméticos, paños fijos de piso a techo, vidrio repartido y sistemas de abrir.',
    specs: 'MADERA MACIZA • LÍNEA ALUMINIO',
    image: 'images/ventanas-aluminio.jpg',
    alt: 'Ventanales de piso a techo en aluminio anodizado negro y marco de madera',
    spanClass: 'bento-span-4',
  },
  {
    id: 'portones',
    index: '04',
    title: 'Portones Vehiculares',
    description:
      'Portones residenciales de madera dura proyectados en sintonía con la puerta principal.',
    specs: 'LEVADIZOS • BATIENTES • CORREDIZOS',
    image: 'images/exterior-porton.jpg',
    alt: 'Frente residencial con puerta y media de madera y portón vehicular bastonado',
    spanClass: 'bento-span-4',
  },
  {
    id: 'placards',
    index: '05',
    title: 'Frentes de Placard',
    description:
      'Sistemas corredizos y de abrir personalizados de piso a techo para dormitorios y vestidores.',
    specs: 'GUÍAS SILENCIOSAS • A MEDIDA',
    image: 'images/interior-fluted.jpg',
    alt: 'Carpintería interior a medida en madera natural y vidrio',
    spanClass: 'bento-span-4',
  },
];

export const SHOWCASE_WORKS = [
  {
    id: 'work-01',
    code: 'SERIE 01',
    material: 'NOGAL SELECCIONADO',
    title: 'Portada Pivotante Bastonada',
    summary:
      'Listones verticales macizos con tratamiento protector exterior y barral largo en bronce oscuro.',
    image: 'images/hero-door.jpg',
    alt: 'Detalle nocturno de portada bastonada de madera maciza con iluminación cálida',
  },
  {
    id: 'work-02',
    code: 'SERIE 02',
    material: 'ROBLE & FLUTED GLASS',
    title: 'Puerta Interior Acanalada',
    summary:
      'Paso de luz natural entre ambientes preservando la intimidad visual mediante vidrio acanalado.',
    image: 'images/interior-fluted.jpg',
    alt: 'Puerta interior de roble con paño central de vidrio acanalado',
  },
  {
    id: 'work-03',
    code: 'SERIE 03',
    material: 'FACHADA INTEGRAL',
    title: 'Puerta y Media + Portón',
    summary:
      'Resolución continua de acceso peatonal con paño lateral esmerilado y portón vehicular.',
    image: 'images/exterior-porton.jpg',
    alt: 'Acceso residencial con puerta y media de madera y portón vehicular a juego',
  },
  {
    id: 'work-04',
    code: 'SERIE 04',
    material: 'ALUMINIO & MADERA',
    title: 'Paños Fijos & Aberturas',
    summary:
      'Integración interior-exterior con perfilería de aluminio negro y calidez estructural en madera.',
    image: 'images/ventanas-aluminio.jpg',
    alt: 'Ventanal arquitectónico en aluminio negro y madera con vista al jardín',
  },
];

export const CATALOG_FILTERS = [
  { id: 'todas', label: 'Todas las Líneas' },
  { id: 'ingreso', label: 'Portadas de Ingreso' },
  { id: 'interior', label: 'Puertas de Interior' },
  { id: 'ventanas', label: 'Ventanas' },
  { id: 'portones', label: 'Portones' },
  { id: 'placards', label: 'Frentes de Placard' },
];

export const CATALOG_PRODUCTS = [
  {
    id: 'portada-bastonada-imperial',
    category: 'ingreso',
    code: 'MOD-01 • INGRESO',
    name: 'Portada Bastonada Imperial',
    material: 'Madera Maciza Seleccionada',
    dimensions: '90 × 205 cm / A medida',
    featured: true,
    image: 'images/hero-door.jpg',
    alt: 'Portada Bastonada Imperial en madera maciza',
    description:
      'Construcción de bastones verticales macizos, marco reforzado y barral metálico para ingresos principales.',
  },
  {
    id: 'portada-puerta-y-media',
    category: 'ingreso',
    code: 'MOD-02 • INGRESO',
    name: 'Portada Puerta y Media',
    material: 'Madera Maciza + Paño Lateral',
    dimensions: '120 × 205 cm / A medida',
    featured: true,
    image: 'images/exterior-porton.jpg',
    alt: 'Portada Puerta y Media con paño de vidrio esmerilado',
    description:
      'Doble módulo asimétrico con hoja secundaria de apertura opcional y entrada de luz natural lateral.',
  },
  {
    id: 'puerta-arco-medio-punto',
    category: 'ingreso',
    code: 'MOD-03 • INGRESO',
    name: 'Portada Arco de Medio Punto',
    material: 'Madera Maciza Rebajada',
    dimensions: '90 × 220 cm / A medida',
    featured: false,
    image: 'images/hero-door.jpg',
    alt: 'Carpintería de ingreso en madera maciza hecha en fábrica',
    description:
      'Cabezal curvo trabajado en taller con tableros macizos y herrajes pesados para arquitectura clásica o de autor.',
  },
  {
    id: 'puerta-interior-acanalada',
    category: 'interior',
    code: 'MOD-04 • INTERIOR',
    name: 'Puerta Interior Vidrio Acanalado',
    material: 'Madera Natural + Vidrio Acanalado',
    dimensions: '70 / 80 × 200 cm',
    featured: true,
    image: 'images/interior-fluted.jpg',
    alt: 'Puerta interior con vidrio acanalado vertical',
    description:
      'Equilibrio entre división acústica y continuidad lumínica para estares, estudios y pasillos.',
  },
  {
    id: 'ventana-madera-aluminio',
    category: 'ventanas',
    code: 'MOD-05 • VENTANAS',
    name: 'Ventana & Paño Fijo Arquitectónico',
    material: 'Madera Maciza o Aluminio',
    dimensions: '150 × 110 cm / A medida',
    featured: false,
    image: 'images/ventanas-aluminio.jpg',
    alt: 'Ventanal de aluminio negro y madera',
    description:
      'Opciones en carpintería tradicional de madera o aluminio anodizado con alta estanqueidad.',
  },
  {
    id: 'porton-vehicular-madera',
    category: 'portones',
    code: 'MOD-06 • PORTONES',
    name: 'Portón Vehicular Bastonado',
    material: 'Madera Dura + Bastidor Metálico',
    dimensions: '240 × 210 cm / A medida',
    featured: false,
    image: 'images/exterior-porton.jpg',
    alt: 'Portón vehicular bastonado en fachada moderna',
    description:
      'Preparado para sistemas levadizos, corredizos o batientes manteniendo la estética del ingreso.',
  },
  {
    id: 'frente-placard-medida',
    category: 'placards',
    code: 'MOD-07 • PLACARDS',
    name: 'Frente de Placard Integral',
    material: 'Madera Seleccionada / Enchapada',
    dimensions: '180 × 240 cm / A medida',
    featured: false,
    image: 'images/interior-fluted.jpg',
    alt: 'Frente de placard en madera a medida',
    description:
      'Hojas de piso a techo con rieles de deslizamiento suave y continuidad de veta entre paños.',
  },
];

export const SPECIFIER_CONFIG = {
  types: [
    'Portada de Ingreso',
    'Puerta y Media',
    'Puerta Arco Medio Punto',
    'Puerta de Interior',
    'Ventana Madera / Aluminio',
    'Portón Vehicular',
    'Frente de Placard',
  ],
  materials: [
    'Madera Maciza (Exterior)',
    'Madera Seleccionada (Interior)',
    'Aluminio Negro Anodizado',
    'Aluminio Natural / Blanco',
  ],
  finishes: [
    'Bastonada Vertical',
    'Tablero Rebajado / Ciega',
    'Con Vidrio Acanalado',
    'Vidrio Repartido / Esmerilado',
  ],
  standardSizes: [
    '80 × 200 cm',
    '90 × 205 cm',
    '120 × 205 cm (1 y ½)',
    '240 × 210 cm (Portón)',
    'A Medida en Obra',
  ],
};
