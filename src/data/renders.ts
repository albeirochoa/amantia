// Renders del arquitecto (diseño "Refugio de Sombra"), convertidos a WebP en 800 y 1600 px, y fotos reales (FOTOS).
// Siempre se muestran con la etiqueta "Render". Nunca usar estos archivos como foto real.
// Excluida por el dueño: exterior entre jardines al atardecer (2026-10-15).
// Las imágenes "conceptual" son generadas con IA: se etiquetan "Imagen conceptual", nunca "Render".

export interface Render {
  file: string; // nombre base en /public/images/{dir ?? 'renders'}/{file}-{ancho}.webp
  alt: string;
  caption: string;
  /** render = del arquitecto; conceptual = imagen generada con IA, NO es el diseño real; foto = foto real del lugar. */
  kind: 'render' | 'conceptual' | 'foto';
  /** Alto en px de la versión de 1600 de ancho (evita saltos de diseño). */
  h: number;
  /** Solo fotos: carpeta bajo /public/images/ (p. ej. 'fotos/portada'). */
  dir?: string;
  /** Anchos disponibles en WebP. Por defecto 800 y 1600. */
  widths?: number[];
  /** Solo fotos usadas como portada: opacidad del velo navy (30 por defecto; más alto en fotos claras o con mucho detalle). */
  veil?: 30 | 40 | 50;
}

const r = (file: string, alt: string, caption: string): Render => ({ file, alt, caption, kind: 'render', h: 1198 });
const c = (file: string, alt: string, caption: string, h: number): Render => ({ file, alt, caption, kind: 'conceptual', h });

const f = (dir: string, file: string, alt: string, caption: string, h: number, widths?: number[], veil?: 30 | 40 | 50): Render => ({ file, alt, caption, kind: 'foto', h, dir, widths, veil });

export const label = (img: Render) => (img.kind === 'render' ? 'Render' : img.kind === 'foto' ? 'Foto' : 'Imagen conceptual');

// Fotos reales del lugar (Nikon D3200, diciembre de 2026). Etiqueta "Foto".
export const FOTOS = {
  portadaJacuzzi: f('fotos/portada', 'jacuzzi-cordillera', 'Jacuzzi con borde de madera junto a la piscina privada de una cabaña de Amantia, frente a la cordillera en Quebradanegra', 'Jacuzzi y piscina privados', 900, [800, 1600, 2400]),
  // Horizontales con versión de 2400 (sirven de portada)
  habitacionVentana: f('fotos/cabana-azul', 'habitacion-ventana', 'Habitación de una cabaña de Amantia con cama doble, pared en tonos azules y ventana a la vegetación', 'La habitación', 1064, [800, 1600, 2400], 40),
  jacuzziPalmas: f('fotos/cabana-verde', 'jacuzzi-palmas', 'Jacuzzi privado revestido en piedra, con palmas y vegetación detrás, en una cabaña de Amantia', 'El jacuzzi', 1064, [800, 1600, 2400]),
  bancaMirador: f('fotos/exteriores', 'banca-mirador', 'Banca de madera en el mirador de Amantia, frente a las montañas de Quebradanegra', 'El mirador', 1064, [800, 1600, 2400]),
  cabanaAzulPiscina: f('fotos/cabana-azul', 'cabana-azul-piscina', 'Cabaña de Amantia con fachada de vidrio y piedra, y su piscina privada al frente', 'La cabaña y su piscina', 1064, [800, 1600, 2400], 50),
  piscinaIluminada: f('fotos/cabana-azul', 'piscina-iluminada-hd', 'Piscina privada iluminada frente a una cabaña de Amantia', 'La piscina iluminada', 1064, [800, 1600, 2400], 50),
  habitacionCama: f('fotos/cabana-azul', 'habitacion-cama', 'Cama doble con cobija azul sobre base de madera flotante, pared en tonos azules y lámparas de mimbre; al fondo, la barra con muro de piedra', 'La habitación', 900, [800, 1600, 2400]),
  // Horizontales
  habitacionCompleta: f('fotos/cabana-azul', 'habitacion-completa', 'Habitación completa de una cabaña de Amantia, con cama doble, sofá y ventanas a la vegetación', 'Habitación', 1064),
  banoEspejo: f('fotos/cabana-azul', 'bano-espejo-vista', 'Baño con espejo redondo que refleja la montaña, lavamanos negro y ducha en vidrio', 'Baño con vista', 1064),
  cocinetaLamparas: f('fotos/cabana-azul', 'cocineta-lamparas', 'Cocineta con muro de piedra natural, repisas de madera y lámparas de mimbre', 'La cocineta', 1064),
  cocinetaMinibar: f('fotos/cabana-azul', 'cocineta-minibar', 'Cocineta en madera con minibar, lavaplatos y repisas', 'Cocineta y minibar', 1064),
  // Cuadradas (editadas o de celular)
  camaVistaMontana: f('fotos/cabana-verde', 'cama-vista-montana', 'Cama frente al ventanal de piso a techo, con vista a las montañas desde una cabaña de Amantia', 'Despertar frente a la montaña', 1600),
  cabanaTerraza: f('fotos/cabana-verde', 'cabana-terraza', 'Terraza de una cabaña de Amantia con mesa y sillas de madera sobre el césped', 'La terraza', 1600),
  cabanaJacuzzi: f('fotos/cabana-verde', 'cabana-jacuzzi-catamaran', 'Cabaña de Amantia con su jacuzzi en piedra, malla de descanso y banca de madera en el jardín', 'Cabaña, jacuzzi y jardín', 1600, undefined, 40),
  piscinaAmanecer: f('fotos/cabana-verde', 'piscina-amanecer', 'Piscina privada al amanecer, con neblina sobre las montañas', 'La piscina al amanecer', 1600),
  nocheCabanaVerde: f('fotos/cabana-verde', 'noche-cabana-verde', 'Cabaña de Amantia de noche, con las luces encendidas y la piscina iluminada', 'La cabaña, de noche', 1600),
  nocheBano: f('fotos/cabana-verde', 'noche-bano', 'Baño de noche con muro de piedra, luz cálida y ducha con tragaluz', 'El baño, de noche', 1600),
  nocheCocineta: f('fotos/cabana-verde', 'noche-cocineta', 'Cocineta de noche con barra, muro de piedra y lámparas encendidas', 'La cocineta, de noche', 1600),
  nochePiscina: f('fotos/cabana-azul', 'noche-piscina', 'Piscina privada iluminada de noche, junto a la terraza de madera', 'La piscina, de noche', 1600),
  habitacionNoche: f('fotos/cabana-verde', 'habitacion-noche', 'Habitación de noche con luz cálida de las lámparas colgantes, pared en tonos verdes y cama doble', 'La habitación, de noche', 1600),
  nocheCabanaPiscina: f('fotos/cabana-azul', 'noche-cabana-piscina', 'Cabaña de Amantia de noche, con el interior iluminado y la piscina encendida', 'Cabaña y piscina, de noche', 1600),
  // Verticales
  lavamanos: f('fotos/cabana-azul', 'lavamanos-detalle', 'Lavamanos negro sobre mármol, con muro de piedra redondo detrás', 'Lavamanos y piedra', 2407),
  barra: f('fotos/cabana-azul', 'barra-vertical', 'Barra de madera con dos butacos y muro de piedra natural', 'La barra', 2407),
} as const;

export const RENDERS = {
  piscinaAtardecer: r('cabana-piscina-atardecer', 'Render de una cabaña de Amantia en Quebradanegra al atardecer, con su piscina privada en primer plano', 'Cabaña y piscina privada'),
  piscinaDia: r('cabana-piscina-dia', 'Render de una cabaña de Amantia en Quebradanegra de día, con piscina privada y tumbonas', 'La piscina, de día'),
  terrazaNoche: r('terraza-piscina-noche', 'Render de la terraza y la piscina privada de una cabaña de Amantia, iluminadas de noche', 'La terraza, de noche'),
  habitacionVentanal: r('habitacion-ventanal', 'Render de la habitación con ventanal hacia la vegetación', 'Habitación'),
  habitacionCalida: r('habitacion-calida', 'Render de la habitación con luz cálida y cama doble', 'Habitación, luz cálida'),
  habitacionDetalle: r('habitacion-detalle', 'Render de la cama y la pared de acento de la habitación', 'Detalle de la habitación'),
  banoDucha: r('bano-ducha', 'Render del baño con ducha abierta a la vegetación', 'Baño'),
  banoLavamanos: r('bano-lavamanos', 'Render del lavamanos en piedra del baño', 'Baño, piedra natural'),
  interiorPiedra: r('interior-piedra', 'Render de un interior con muro de piedra natural y madera', 'Piedra y madera'),
  interiorBarra: r('interior-barra', 'Render de un interior con barra de madera y repisas iluminadas', 'Interior'),
  // Imágenes conceptuales (IA), aprobadas por el dueño el 2026-10-15. Siempre con la etiqueta "Imagen conceptual".
  jacuzziMontanas: c('conceptual-jacuzzi-montanas', 'Imagen conceptual de un jacuzzi en piedra junto a una piscina, con vista a las montañas', 'Jacuzzi y piscina', 900),
  portonLlegada: c('conceptual-porton-llegada', 'Imagen conceptual del portón de entrada de Amantia al atardecer', 'La llegada', 1098),
} as const;

const base = (img: Render) => `/images/${img.dir ?? 'renders'}/${img.file}`;
export const srcset = (img: Render) => (img.widths ?? [800, 1600]).map((w) => `${base(img)}-${w}.webp ${w}w`).join(', ');
export const src = (img: Render, w: 800 | 1600 = 1600) => `${base(img)}-${w}.webp`;
