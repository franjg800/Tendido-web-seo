export type Consentimiento = { v: 1; analitica: boolean; terceros: boolean; fecha: number }

export const CLAVE = 'tendido-cookies'
export const EVENTO = 'tendido:cookies'
export const ABRIR = 'tendido:cookies-abrir'
/** El consentimiento se vuelve a pedir a los 12 meses (la guía de la AEPD admite hasta 24). */
const VIGENCIA = 365 * 24 * 3600 * 1000

export function leer(): Consentimiento | null {
  try {
    const c = JSON.parse(localStorage.getItem(CLAVE) ?? 'null') as Consentimiento | null
    if (!c || c.v !== 1 || Date.now() - c.fecha > VIGENCIA) return null
    return c
  } catch {
    return null
  }
}

export function guardar(analitica: boolean, terceros: boolean) {
  const c: Consentimiento = { v: 1, analitica, terceros, fecha: Date.now() }
  try {
    localStorage.setItem(CLAVE, JSON.stringify(c))
  } catch {}
  window.dispatchEvent(new CustomEvent(EVENTO, { detail: c }))
  return c
}

export const abrirAjustes = () => window.dispatchEvent(new Event(ABRIR))
