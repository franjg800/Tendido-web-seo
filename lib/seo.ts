export const SITE = (process.env.NEXT_PUBLIC_SITE_URL ?? '').replace(/\/+$/, '')
// Sin dominio propio, en Vercel se usa la URL del despliegue (así og:image y las canónicas no apuntan a localhost
// y las vistas previas en WhatsApp funcionan); fuera de Vercel, localhost. No cambia INDEXABLE.
const VERCEL_HOST = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
export const SITE_O_LOCAL = SITE || (VERCEL_HOST ? `https://${VERCEL_HOST}` : 'http://localhost:3000')
export const APP_URL = (process.env.NEXT_PUBLIC_APP_URL ?? 'https://tendido-silk.vercel.app').replace(/\/+$/, '')

/**
 * Solo se indexa con dominio propio y en producción. En Vercel, las vistas previas
 * (VERCEL_ENV=preview) nunca se indexan; fuera de Vercel basta con NEXT_PUBLIC_SITE_URL.
 */
export const INDEXABLE = !!SITE && (process.env.VERCEL_ENV ?? 'production') === 'production'

export const url = (ruta: string) => SITE_O_LOCAL + (ruta === '/' ? '' : ruta)

/**
 * Si pasa de 155 caracteres, se recorta por el último final de frase o, si no hay,
 * por la última coma antes del límite (§6.3).
 */
export function descripcion(texto: string, max = 155) {
  if (texto.length <= max) return texto
  const parte = texto.slice(0, max)
  const punto = parte.lastIndexOf('. ')
  if (punto > 80) return parte.slice(0, punto + 1)
  const coma = parte.lastIndexOf(',')
  if (coma > 60) return parte.slice(0, coma) + '.'
  return parte.slice(0, parte.lastIndexOf(' ')) + '…'
}

export function migas(items: { nombre: string; ruta: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.nombre, item: url(it.ruta) })),
  }
}
