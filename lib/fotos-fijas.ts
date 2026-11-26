/**
 * Fotos reales que usa la web (diseño §5.3). Autor, licencia y archivo de Commons
 * se leen de datos.json; aquí solo va qué se ve y dónde se usa.
 * Sin imports: lo usan Next y scripts/preparar.ts.
 */
export type FotoFija = {
  id: string
  archivo: string
  /** Texto alternativo */
  alt: string
  /** Qué se ve (pie largo, para créditos) */
  queSeVe: string
  /** Dónde aparece */
  donde: string
}

export const FOTOS_FIJAS: FotoFija[] = [
  {
    id: 'F1',
    archivo: 'c_plaza_real_maestranza_de_caballeria_de_sevilla_0.webp',
    alt: 'El ruedo y los tendidos de la Real Maestranza de Caballería de Sevilla',
    queSeVe: 'Ruedo y tendidos de la Real Maestranza de Caballería, Sevilla',
    donde: 'Portada (fondo de la tarjeta) y Las plazas: Sevilla',
  },
  {
    id: 'F2',
    archivo: 'c_plaza_las_ventas_2.webp',
    alt: 'Fachada de ladrillo de la plaza de toros de Las Ventas, en Madrid',
    queSeVe: 'Fachada de Las Ventas, Madrid',
    donde: 'Portada: Las plazas, Madrid',
  },
  {
    id: 'F3',
    archivo: 'c_plaza_pamplona_2.webp',
    alt: 'Las puertas rojas de la plaza de toros de Pamplona',
    queSeVe: 'Puertas de la plaza de toros de Pamplona',
    donde: 'Portada: Las plazas, Pamplona',
  },
  {
    id: 'F4',
    archivo: 'c_plaza_valencia_1.webp',
    alt: 'La plaza de toros de Valencia',
    queSeVe: 'Plaza de toros de Valencia',
    donde: 'Portada: Las plazas, Valencia',
  },
  {
    id: 'F5',
    archivo: 'c_plaza_zaragoza_3.webp',
    alt: 'La plaza de toros de La Misericordia, en Zaragoza',
    queSeVe: 'Plaza de La Misericordia, Zaragoza',
    donde: 'Portada: Las plazas, Zaragoza',
  },
  {
    id: 'F6',
    archivo: 'c_plaza_el_puerto_de_santa_maria_2.webp',
    alt: 'El callejón y el ruedo de la plaza de toros de El Puerto de Santa María',
    queSeVe: 'Callejón y ruedo de la plaza de El Puerto de Santa María',
    donde: 'Portada: Las plazas, El Puerto',
  },
  {
    id: 'F7',
    archivo: 'c_plaza_cordoba_2.webp',
    alt: 'Alejandro Talavante con el capote en la plaza de Los Califas, Córdoba',
    queSeVe: 'Alejandro Talavante en la plaza de Los Califas, Córdoba',
    donde: 'Portada: Avisos',
  },
  {
    id: 'F8',
    archivo: 'm_c_ganaderia_el_pilar_0.webp',
    alt: 'Gómez del Pilar recibe a portagayola en Las Ventas',
    queSeVe: 'Gómez del Pilar, a portagayola en Las Ventas',
    donde: 'Portada: Ferias de 2026',
  },
  {
    id: 'F9',
    archivo: 'l_torero_alejandro-talavante.webp',
    alt: 'Alejandro Talavante con la muleta',
    queSeVe: 'Alejandro Talavante',
    donde: 'Escalafón taurino',
  },
  {
    id: 'F10',
    archivo: 'c_torero_sanchez_vara_0.webp',
    alt: 'Sánchez Vara da un derechazo en Céret, en 2022',
    queSeVe: 'Sánchez Vara en Céret, 2022',
    donde: 'Glosario taurino',
  },
  {
    id: 'F11',
    archivo: 'l_torero_joselito-adame.webp',
    alt: 'Joselito Adame en la plaza llena de Mont-de-Marsan, en 2014',
    queSeVe: 'Joselito Adame en Mont-de-Marsan, 2014',
    donde: 'Ferias taurinas',
  },
]

export const CAPTURAS = [
  'hoy',
  'calendario',
  'festejo',
  'escalafon',
  'torero',
  'liga',
  'mapa',
  'glosario',
  'pasaporte',
  'logro',
  'tarjetero',
  'tarjetas',
] as const

export const TEMPORADAS_ESCALAFON = [2026, 2025]
export const TIPOS_ESCALAFON = ['matador', 'novillero', 'rejoneador'] as const
export const FILAS_ESCALAFON = 50
