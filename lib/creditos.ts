import 'server-only'
import { repo, todasLasFerias } from './datos'
import { FOTOS_FIJAS, FILAS_ESCALAFON, TEMPORADAS_ESCALAFON, TIPOS_ESCALAFON } from './fotos-fijas'
import { altDePie, commonsUrl, licenciaUrl, primeraLibre, type Foto } from './logica'

export type Credito = {
  archivo: string
  src: string
  queSeVe: string
  autor: string
  licencia: string
  urlAutor: string | null
  urlLicencia: string | null
  donde: string[]
}

let indice: Map<string, Foto> | null = null
function indiceFotos() {
  if (!indice) {
    indice = new Map()
    const d = repo().datos
    for (const e of [...d.toreros, ...d.plazas]) for (const f of e.fotos ?? []) if (!indice.has(f.archivo)) indice.set(f.archivo, f)
  }
  return indice
}

export function foto(archivo: string): Foto {
  const f = indiceFotos().get(archivo)
  if (!f) throw new Error('Foto sin datos de autor/licencia: ' + archivo)
  return f
}

export function creditoCorto(archivo: string) {
  const f = foto(archivo)
  return {
    autor: f.autor ?? '',
    licencia: f.licencia ?? '',
    urlAutor: commonsUrl(f.pie),
    urlLicencia: licenciaUrl(f.licencia ?? ''),
  }
}

/** Todas las fotos de terceros que publica la web, con dónde aparece cada una. */
export function creditos(): Credito[] {
  const r = repo()
  const m = new Map<string, Credito>()
  const anota = (archivo: string, src: string, queSeVe: string, donde: string) => {
    const f = foto(archivo)
    const c = m.get(archivo)
    if (c) {
      if (!c.donde.includes(donde)) c.donde.push(donde)
      return
    }
    m.set(archivo, {
      archivo,
      src,
      queSeVe,
      autor: f.autor ?? '',
      licencia: f.licencia ?? '',
      urlAutor: commonsUrl(f.pie),
      urlLicencia: licenciaUrl(f.licencia ?? ''),
      donde: [donde],
    })
  }
  for (const f of FOTOS_FIJAS) anota(f.archivo, `/fotos/${f.archivo}`, f.queSeVe, f.donde)
  for (const fe of todasLasFerias()) {
    const f = primeraLibre(fe.plaza.fotos)
    if (f) anota(f.archivo, `/fotos/${f.archivo}`, altDePie(f.pie), `${fe.nombre} ${fe.anio}`)
  }
  for (const anio of TEMPORADAS_ESCALAFON)
    for (const tipo of TIPOS_ESCALAFON)
      for (const l of r.escalafon(anio, tipo).slice(0, FILAS_ESCALAFON)) {
        const f = primeraLibre(r.toreros.get(l.id)?.fotos)
        if (f) anota(f.archivo, `/fotos/avatar/${f.archivo}`, `${l.nombre} (${altDePie(f.pie)})`, `Escalafón ${anio}`)
      }
  return [...m.values()]
}
