/**
 * Lógica de datos de Tendido, portada tal cual desde la app:
 * composeApp/.../datos/Repositorio.kt (escalafon, actuaciones, rolEn, enZona, festejosDeTemporada)
 * y pantallas/Ferias.kt (triunfadores).
 *
 * Este archivo no importa nada: lo usan tanto Next (lib/datos.ts) como los scripts de node.
 */

export type Foto = { archivo: string; autor?: string; licencia?: string; pie?: string }
export type Toro = {
  n: number
  ganaderia: string
  lidiador: string
  resultado: string
  clase: string
  orejas: number
  rabos: number
}
export type Festejo = {
  id: number
  fecha: string
  plaza: string
  tipo: string
  tipoTexto: string
  feria: string | null
  ganaderias: string[]
  lidiadores: string[]
  toros: Toro[]
}
export type Plaza = {
  id: string
  nombre: string
  ciudad: string
  provincia?: string
  pais: string
  categoria?: string
  fotos?: Foto[]
}
export type Torero = { id: string; nombre: string; tipo: string; fotos?: Foto[] }
export type Ganaderia = { id: string; nombre: string }
export type Termino = { termino: string; categoria: string; definicion: string }
export type Canal = { nombre: string; tipo: string; ambito: string; descripcion: string; url: string }

export type Datos = {
  generado: string
  festejos: Festejo[]
  toreros: Torero[]
  ganaderias: Ganaderia[]
  plazas: Plaza[]
  glosario: Termino[]
  canales: Canal[]
  nombresLidiadores: Record<string, string>
  tipoLidiador: Record<string, string>
  nombresGanaderias: Record<string, string>
}

/* ------------------------------------------------------------------ fotos */

const LIBRES = /^(CC0|CC BY|CC BY-SA|FAL|GFDL|Dominio público|Public domain)/i
export const esLibre = (f?: Foto | null): f is Foto =>
  !!f && !!f.licencia && LIBRES.test(f.licencia) && !/personal/i.test(f.licencia)
export const primeraLibre = (fotos?: Foto[]) => (fotos ?? []).find(esLibre)

export function licenciaUrl(licencia: string): string | null {
  const l = licencia.trim()
  if (/^CC0/i.test(l)) return 'https://creativecommons.org/publicdomain/zero/1.0/deed.es'
  if (/^FAL/i.test(l)) return 'https://artlibre.org/licence/lal/es/'
  if (/^GFDL/i.test(l)) return 'https://www.gnu.org/licenses/fdl-1.3.html'
  const m = l.match(/^CC (BY(?:-SA)?) (\d\.\d)(?: (ES))?/i)
  if (m) {
    const tipo = m[1].toLowerCase()
    return m[3]
      ? `https://creativecommons.org/licenses/${tipo}/${m[2]}/es/deed.es`
      : `https://creativecommons.org/licenses/${tipo}/${m[2]}/deed.es`
  }
  return null
}
export const commonsUrl = (pie?: string) =>
  pie ? 'https://commons.wikimedia.org/wiki/' + encodeURI(pie.replace(/ /g, '_')) : null
/** Texto alternativo a partir del pie del archivo: sin «File:» ni extensión. */
export const altDePie = (pie?: string) =>
  (pie ?? '').replace(/^File:/i, '').replace(/\.[a-z0-9]{2,4}$/i, '').trim()

/* ------------------------------------------------------------------ texto */

export function slugify(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/ñ/g, 'n')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/** Siempre con punto de millares (es-ES no lo pone en números de 4 cifras). */
export function num(n: number): string {
  const s = String(Math.trunc(Math.abs(n)))
  const conPuntos = s.replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  return (n < 0 ? '-' : '') + conPuntos
}

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
const MESES_CORTOS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']
const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado']

const partes = (iso: string) => {
  const [a, m, d] = iso.split('-').map(Number)
  return { a, m, d }
}
export const nombreMes = (m: number) => MESES[m - 1]
export const fechaLarga = (iso: string) => {
  const { a, m, d } = partes(iso)
  return `${d} de ${MESES[m - 1]} de ${a}`
}
/** «12 de abril» */
export const fechaDiaMes = (iso: string) => {
  const { m, d } = partes(iso)
  return `${d} de ${MESES[m - 1]}`
}
/** «Domingo 12 de abril» */
export const fechaConDia = (iso: string) => {
  const { a, m, d } = partes(iso)
  const dia = DIAS[new Date(Date.UTC(a, m - 1, d)).getUTCDay()]
  return `${dia} ${d} de ${MESES[m - 1]}`
}
/** «8 may – 7 jun», «5 – 26 abr», «12 abr» */
export function rangoCorto(desde: string, hasta: string): string {
  const a = partes(desde)
  const b = partes(hasta)
  if (desde === hasta) return `${a.d} ${MESES_CORTOS[a.m - 1]}`
  if (a.m === b.m) return `${a.d} – ${b.d} ${MESES_CORTOS[b.m - 1]}`
  return `${a.d} ${MESES_CORTOS[a.m - 1]} – ${b.d} ${MESES_CORTOS[b.m - 1]}`
}
/** «Alejandro Talavante, Diego Ventura y Román» */
export function listaY(nombres: string[]): string {
  if (nombres.length <= 1) return nombres.join('')
  return nombres.slice(0, -1).join(', ') + ' y ' + nombres[nombres.length - 1]
}
export const plural = (n: number, uno: string, varios: string) => `${num(n)} ${n === 1 ? uno : varios}`

/** Normaliza `plazas[].pais` (tiene valores sucios) a ISO 3166. */
export function paisISO(pais: string): string | undefined {
  const p = pais ?? ''
  if (/m[aá]xico|méxico/i.test(p)) return 'MX'
  if (/po.?rtugal/i.test(p)) return 'PT'
  if (/p[ae]rú/i.test(p)) return 'PE'
  if (/colom/i.test(p)) return 'CO'
  if (/ecuador/i.test(p)) return 'EC'
  if (/venezuela/i.test(p)) return 'VE'
  if (/españa/i.test(p)) return 'ES'
  if (/francia/i.test(p)) return 'FR'
  return undefined
}

/* --------------------------------------------------------- repositorio */

export const PAISES_EUROPA = new Set(['España', 'Francia', 'Portugal'])

export type Actuacion = { lidiador: string; toros: Toro[]; orejas: number; rabos: number; puertaGrande: boolean }

export type Linea = {
  id: string
  nombre: string
  tipo: string
  festejos: number
  orejas: number
  rabos: number
  toros: number
  puertasGrandes: number
  indultos: number
}

export type Repo = ReturnType<typeof crearRepo>

export function crearRepo(datos: Datos) {
  const festejos = [...datos.festejos].sort((a, b) => (a.fecha < b.fecha ? 1 : a.fecha > b.fecha ? -1 : 0))
  const plazas = new Map(datos.plazas.map((p) => [p.id, p]))
  const toreros = new Map(datos.toreros.map((t) => [t.id, t]))

  const nombreLidiador = (id: string) => toreros.get(id)?.nombre ?? datos.nombresLidiadores[id] ?? id
  const nombreGanaderia = (id: string) => datos.ganaderias.find((g) => g.id === id)?.nombre ?? datos.nombresGanaderias[id] ?? id
  const tipoLidiador = (id: string) => toreros.get(id)?.tipo ?? datos.tipoLidiador[id] ?? 'matador'
  const paisDe = (f: Festejo) => plazas.get(f.plaza)?.pais ?? 'España'
  const enEuropa = (f: Festejo) => PAISES_EUROPA.has(paisDe(f))

  const rolEn = (f: Festejo, id: string): string => {
    switch (f.tipo) {
      case 'corrida':
        return 'matador'
      case 'novillada':
        return 'novillero'
      case 'rejones':
        return 'rejoneador'
      default:
        return tipoLidiador(id)
    }
  }

  const actuaciones = (f: Festejo): Actuacion[] =>
    f.lidiadores.map((l) => {
      const toros = f.toros.filter((t) => t.lidiador === l)
      const orejas = toros.reduce((s, t) => s + t.orejas, 0)
      const rabos = toros.reduce((s, t) => s + t.rabos, 0)
      return { lidiador: l, toros, orejas, rabos, puertaGrande: orejas >= 2 }
    })

  const festejosDeTemporada = (anio: number) => festejos.filter((f) => f.fecha.startsWith(String(anio)))

  /** Escalafón de la zona Europa (como el de la app por defecto). */
  const escalafon = (anio: number, tipo: string): Linea[] => {
    const m = new Map<string, Linea>()
    for (const f of festejosDeTemporada(anio)) {
      if (!enEuropa(f) || f.tipo === 'festival' || f.tipo === 'otro') continue
      for (const a of actuaciones(f)) {
        if (rolEn(f, a.lidiador) !== tipo) continue
        let l = m.get(a.lidiador)
        if (!l) {
          l = { id: a.lidiador, nombre: nombreLidiador(a.lidiador), tipo, festejos: 0, orejas: 0, rabos: 0, toros: 0, puertasGrandes: 0, indultos: 0 }
          m.set(a.lidiador, l)
        }
        l.festejos++
        l.orejas += a.orejas
        l.rabos += a.rabos
        l.toros += a.toros.length
        l.indultos += a.toros.filter((t) => t.clase === 'indulto').length
        if (a.puertaGrande) l.puertasGrandes++
      }
    }
    // sortedWith es estable en Kotlin; Array.sort también lo es en V8.
    return [...m.values()].sort((a, b) => b.festejos - a.festejos || b.orejas - a.orejas || b.rabos - a.rabos)
  }

  return {
    datos,
    festejos,
    plazas,
    toreros,
    nombreLidiador,
    nombreGanaderia,
    tipoLidiador,
    paisDe,
    rolEn,
    actuaciones,
    festejosDeTemporada,
    escalafon,
    temporadas: [...new Set(festejos.map((f) => Number(f.fecha.slice(0, 4))))].sort((a, b) => b - a),
  }
}

/* ---------------------------------------------------------------- ferias */

export type Feria = {
  slug: string
  nombre: string
  anio: number
  plaza: Plaza
  festejos: Festejo[] // por fecha ascendente
  desde: string
  hasta: string
}

export type Triunfador = { id: string; nombre: string; orejas: number; rabos: number; tardes: number; hombros: number }

/** Ferias con 2 festejos o más, agrupadas por feria + plaza + año. */
export function ferias(repo: Repo): Feria[] {
  const grupos = new Map<string, Festejo[]>()
  for (const f of repo.festejos) {
    if (!f.feria) continue
    const k = `${f.feria}|${f.plaza}|${f.fecha.slice(0, 4)}`
    const g = grupos.get(k)
    if (g) g.push(f)
    else grupos.set(k, [f])
  }
  const lista: Feria[] = []
  for (const [k, fs] of grupos) {
    if (fs.length < 2) continue
    const [nombre, plazaId, anio] = k.split('|')
    const plaza = repo.plazas.get(plazaId) ?? { id: plazaId, nombre: plazaId, ciudad: '', pais: 'España' }
    const orden = [...fs].sort((a, b) => (a.fecha < b.fecha ? -1 : a.fecha > b.fecha ? 1 : a.id - b.id))
    lista.push({
      slug: slugFeria(nombre, plaza.ciudad, Number(anio)),
      nombre,
      anio: Number(anio),
      plaza,
      festejos: orden,
      desde: orden[0].fecha,
      hasta: orden[orden.length - 1].fecha,
    })
  }
  return lista.sort((a, b) => (a.desde < b.desde ? -1 : a.desde > b.desde ? 1 : a.nombre.localeCompare(b.nombre, 'es')))
}

export function slugFeria(nombre: string, ciudad: string, anio: number): string {
  const sf = slugify(nombre)
  const sc = slugify(ciudad)
  return sc && !sf.includes(sc) ? `${sf}-${sc}-${anio}` : `${sf}-${anio}`
}

/** ¿El nombre de la feria ya contiene la ciudad? */
export const feriaNombraCiudad = (fe: Feria) => !fe.plaza.ciudad || slugify(fe.nombre).includes(slugify(fe.plaza.ciudad))

/**
 * Triunfadores de la feria (Ferias.kt): al menos 1 oreja, por orejas y rabos, los 8 primeros.
 * Desempate fijado por la web: más salidas a hombros, menos tardes, orden alfabético.
 */
export function triunfadores(repo: Repo, fe: Feria, limite = 8): Triunfador[] {
  const m = new Map<string, Triunfador>()
  for (const f of fe.festejos) {
    for (const a of repo.actuaciones(f)) {
      let v = m.get(a.lidiador)
      if (!v) {
        v = { id: a.lidiador, nombre: repo.nombreLidiador(a.lidiador), orejas: 0, rabos: 0, tardes: 0, hombros: 0 }
        m.set(a.lidiador, v)
      }
      v.orejas += a.orejas
      v.rabos += a.rabos
      v.tardes++
      if (a.puertaGrande) v.hombros++
    }
  }
  return [...m.values()]
    .filter((v) => v.orejas > 0)
    .sort(
      (a, b) =>
        b.orejas - a.orejas ||
        b.rabos - a.rabos ||
        b.hombros - a.hombros ||
        a.tardes - b.tardes ||
        a.nombre.localeCompare(b.nombre, 'es'),
    )
    .slice(0, limite)
}

/** «Alejandro Talavante, Diego Ventura y Román · 3»: los empatados en el máximo de orejas. */
export function masOrejas(repo: Repo, fe: Feria): string {
  const t = triunfadores(repo, fe, 1000)
  if (!t.length) return '—'
  const max = t[0].orejas
  const empatados = t.filter((x) => x.orejas === max).map((x) => x.nombre)
  const nombres = empatados.length > 3 ? `${empatados.slice(0, 2).join(', ')} y ${empatados.length - 2} más` : listaY(empatados)
  return `${nombres} · ${max}`
}

export function resumenFeria(repo: Repo, fe: Feria) {
  let orejas = 0
  let hombros = 0
  for (const f of fe.festejos) {
    for (const a of repo.actuaciones(f)) {
      orejas += a.orejas
      if (a.puertaGrande) hombros++
    }
  }
  return { festejos: fe.festejos.length, orejas, hombros }
}
