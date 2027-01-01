// Datos de hecho del sitio. Fuente: docs/strategy/datos-amantia.md (HARD RULE 1).
// Nada que no esté CONFIRMED allí entra aquí; lo pendiente va como TODO.

export const SITE = {
  name: 'Amantia',
  url: 'https://amantia.com.co',
  email: 'hola@amantia.com.co',
  instagram: null as string | null, // TODO: confirmar @amantiacundinamarca
  whatsapp: '573126311226', // CONFIRMED (dueño, 2026-10-15): +57 312 631 1226
  phoneDisplay: '+57 312 631 1226',
  address: {
    street: 'Vereda Casa Vieja',
    locality: 'Quebradanegra',
    region: 'Cundinamarca',
    country: 'CO',
  },
  geo: { lat: 5.137415, lon: -74.480506, elevation: 1080 },
  facts: {
    cabins: 3,
    guestsPerCabin: 2,
    minSizeM2: 72, // incluye terraza (interior ≈44 m²). Decir "desde 72 m² con terraza"; una cabaña es más grande
    kmFromBogota: 90,
    kmToVilletaStraight: 14, // 13,9 km en línea recta
    dayTempC: 28,
    nightTempC: 17,
    priceFromCop: 649000, // CONFIRMED (dueño, 2027-01-01): desde, por noche, para dos
  },
  // false = la lista de apertura usa WhatsApp; true = formulario (cuando exista el sistema de captura).
  captureEnabled: false,
  openingDate: null as string | null, // TODO: fecha de apertura
  driveTimeFromBogota: null as string | null, // TODO: tiempo por carretera
  // Google Tag Manager (dueño, 2026-10-16). null = desactivado.
  gtmId: 'GTM-5LCBVRGP' as string | null,
  tagline: 'Menos ruido. Más presencia.',
  // Frase-entidad (ADR-003): primer párrafo visible de la home.
  entity:
    'Amantia es un refugio de tres cabañas privadas para parejas en la vereda Casa Vieja, Quebradanegra (Cundinamarca), a 90 km de Bogotá. Cada una tiene desde 72 m² con terraza, jacuzzi calefactado y piscina propios.',
};

// Navegación. En copy visible no se usa "glamping" fuera de las landings (ADR-003).
export const NAV = [
  { href: '/cabanas/', label: 'Las cabañas' },
  { href: '/glamping-con-jacuzzi/', label: 'Jacuzzi y piscina' },
  { href: '/glamping-en-quebradanegra/', label: 'Ubicación' },
  { href: '/#preguntas', label: 'Preguntas' },
];

/** Enlace de WhatsApp con mensaje prellenado. */
export const waLink = (text: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

/** Precio de referencia: "$649.000". */
/** Lo incluido (idea inicial del dueño, 2027-01-01; puede cambiar): ver docs/strategy/datos-amantia.md. */
export const INCLUYE = {
  corto: 'Incluye un detalle de bienvenida y sales para el jacuzzi.',
  faq: 'Al llegar encuentran un detalle de bienvenida: dos cápsulas de café Nespresso, dos cervezas, palomitas, dos botellas de agua, y sales y espuma para el jacuzzi. En la cocina hay aceite, sal, azúcar, stevia y papel de cocina. En la cabaña también hay cervezas, vino, gaseosas y snacks a la venta.',
};

export const precioDesde = `$${SITE.facts.priceFromCop.toLocaleString('es-CO')}`;

// Llamados a acción (dueño, 2026-12-31): reemplazan a "Avísenme cuando abran".
// Principal: consultar disponibilidad (quien ya tiene fechas). Secundario: pedir información (quien aún no).
export const CTA = {
  disponibilidad: { label: 'Consultar disponibilidad', text: 'Hola, quiero consultar disponibilidad en Amantia. Estas son las fechas que tenemos en mente: ' },
  info: { label: 'Pedir más información', text: 'Hola, quiero más información sobre Amantia.' },
  sorpresa: { label: 'Planear una sorpresa', text: 'Hola, queremos planear una sorpresa en Amantia (aniversario o pedida de mano). ¿Nos ayudan a organizarla?' },
} as const;

/** Atributos de un enlace a WhatsApp: abre en otra pestaña y se mide como click_whatsapp por origen. */
export const waAttrs = (text: string, source: string) => ({
  href: waLink(text),
  target: '_blank',
  rel: 'noopener',
  'data-event': 'click_whatsapp',
  'data-source': source,
});

// Decisión del dueño (2026-10-17): Amantia NO enlaza a QuebradaNegra.com, para que el portal
// se mantenga independiente y ecuánime. No agregar enlaces ni menciones hacia QN.
// Cuando Amantia menciona el municipio, enlaza a la fuente OFICIAL (verificadas 2026-10-17).
export const OFICIAL = {
  alcaldia: 'https://www.quebradanegra-cundinamarca.gov.co/',
  wikipediaQuebradanegra: 'https://es.wikipedia.org/wiki/Quebradanegra',
  wikipediaCundinamarca: 'https://es.wikipedia.org/wiki/Cundinamarca',
};
