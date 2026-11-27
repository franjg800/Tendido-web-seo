/**
 * Prepara los datos y los medios de la web a partir del proyecto de la app.
 *
 *   APP_DIR=/ruta/a/tendido CAPTURAS=/ruta/a/capturas npm run datos
 *
 * - data/datos.json: copia reducida de datos.json (solo los campos que usa la web
 *   y solo las fotos con licencia libre).
 * - public/fotos: las fotos reales que se publican (§5.3), las cabeceras de feria
 *   y los avatares del escalafón (reducidos, sin recortar).
 * - public/capturas: capturas de la app (+ miniaturas para el fondo del carrusel).
 * - data/medios.json: tamaños y blurDataURL de todo lo anterior.
 * - assets/og: fuentes y captura para las imágenes Open Graph.
 */
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync, readdirSync, rmSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { crearRepo, esLibre, ferias, primeraLibre, type Datos } from '../lib/logica.ts'
import { CAPTURAS, FOTOS_FIJAS, FILAS_ESCALAFON, TEMPORADAS_ESCALAFON, TIPOS_ESCALAFON } from '../lib/fotos-fijas.ts'

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..')
const APP = process.env.APP_DIR ?? '/home/claude/w/src/tendido'
const RES = join(APP, 'composeApp/src/commonMain/composeResources')
const CAPS = process.env.CAPTURAS ?? join(APP, 'capturas-web')
const WEB_APP = process.env.WEB_APP_DIR ?? '/home/claude/tendido-web'

const p = (...x: string[]) => join(RAIZ, ...x)
const asegura = (d: string) => mkdirSync(d, { recursive: true })

/* 1. datos ----------------------------------------------------------- */
const bruto = JSON.parse(readFileSync(join(RES, 'files/datos.json'), 'utf8'))
const soloLibres = (fotos?: { licencia?: string }[]) => (fotos ?? []).filter((f) => esLibre(f as never))

const datos: Datos = {
  generado: bruto.generado,
  festejos: bruto.festejos.map((f: Datos['festejos'][number]) => ({
    id: f.id,
    fecha: f.fecha,
    plaza: f.plaza,
    tipo: f.tipo,
    tipoTexto: f.tipoTexto,
    feria: f.feria,
    ganaderias: f.ganaderias,
    lidiadores: f.lidiadores,
    toros: f.toros.map((t) => ({
      n: t.n,
      ganaderia: t.ganaderia,
      lidiador: t.lidiador,
      resultado: t.resultado,
      clase: t.clase,
      orejas: t.orejas,
      rabos: t.rabos,
    })),
  })),
  toreros: bruto.toreros.map((t: Datos['toreros'][number]) => ({ id: t.id, nombre: t.nombre, tipo: t.tipo, fotos: soloLibres(t.fotos) })),
  ganaderias: bruto.ganaderias.map((g: Datos['ganaderias'][number]) => ({ id: g.id, nombre: g.nombre })),
  plazas: bruto.plazas.map((x: Datos['plazas'][number]) => ({
    id: x.id,
    nombre: x.nombre,
    ciudad: x.ciudad,
    provincia: x.provincia,
    pais: x.pais,
    categoria: x.categoria,
    fotos: soloLibres(x.fotos),
  })),
  glosario: bruto.glosario,
  canales: bruto.canales,
  nombresLidiadores: bruto.nombresLidiadores,
  tipoLidiador: bruto.tipoLidiador,
  nombresGanaderias: bruto.nombresGanaderias,
}
// Fotos fijas de la web que ya no salen de la app (la app solo enseña una foto por plaza).
const extra = JSON.parse(readFileSync(p('data/fotos-extra.json'), 'utf8')) as Record<string, { tipo: 'toreros' | 'plazas'; id: string; foto: never }>
for (const [archivo, x] of Object.entries(extra)) {
  const dueno = datos[x.tipo].find((e: { id: string }) => e.id === x.id)
  if (dueno && !(dueno.fotos ?? []).some((f) => f.archivo === archivo)) dueno.fotos = [...(dueno.fotos ?? []), x.foto]
}
asegura(p('data'))
writeFileSync(p('data/datos.json'), JSON.stringify(datos))
console.log('data/datos.json', (JSON.stringify(datos).length / 1024).toFixed(0), 'KB')

/* 2. fotos ----------------------------------------------------------- */
const repo = crearRepo(datos)
const IMG = join(RES, 'files/img')
const todas = new Map<string, true>()
for (const c of ['toreros', 'plazas'] as const) for (const e of datos[c]) for (const f of e.fotos ?? []) todas.set(f.archivo, true)

const grandes = new Set<string>(FOTOS_FIJAS.map((f) => f.archivo))
for (const fe of ferias(repo)) {
  const f = primeraLibre(fe.plaza.fotos)
  if (f) grandes.add(f.archivo)
}
const avatares = new Set<string>()
for (const anio of TEMPORADAS_ESCALAFON)
  for (const tipo of TIPOS_ESCALAFON)
    for (const l of repo.escalafon(anio, tipo).slice(0, FILAS_ESCALAFON)) {
      const f = primeraLibre(repo.toreros.get(l.id)?.fotos)
      if (f) avatares.add(f.archivo)
    }

for (const a of grandes) if (!todas.has(a) && !FOTOS_FIJAS.some((x) => x.archivo === a)) throw new Error('Foto sin licencia libre: ' + a)

rmSync(p('public/fotos'), { recursive: true, force: true })
asegura(p('public/fotos/avatar'))
type Medio = { w: number; h: number; blur?: string }
const medios: { fotos: Record<string, Medio>; avatares: Record<string, Medio>; capturas: Record<string, Medio> } = {
  fotos: {},
  avatares: {},
  capturas: {},
}
const blur = async (src: string) =>
  'data:image/webp;base64,' + (await sharp(src).resize(12, 12, { fit: 'inside' }).webp({ quality: 40 }).toBuffer()).toString('base64')

for (const a of grandes) {
  const src = join(IMG, a)
  copyFileSync(src, p('public/fotos', a))
  const m = await sharp(src).metadata()
  medios.fotos[a] = { w: m.width!, h: m.height!, blur: await blur(src) }
}
for (const a of avatares) {
  const src = join(IMG, a)
  const dst = p('public/fotos/avatar', a)
  // Se reduce (sin recortar ni retocar) para no publicar 900 px para un avatar de 32 px.
  const info = await sharp(src).resize(160, 160, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 78 }).toFile(dst)
  medios.avatares[a] = { w: info.width, h: info.height }
}
console.log('fotos', grandes.size, 'avatares', avatares.size)

/* 3. capturas -------------------------------------------------------- */
if (existsSync(CAPS)) {
  asegura(p('public/capturas/mini'))
  for (const n of CAPTURAS) {
    const src = join(CAPS, `${n}.png`)
    if (!existsSync(src)) throw new Error('Falta la captura ' + src)
    copyFileSync(src, p('public/capturas', `${n}.png`))
    const m = await sharp(src).metadata()
    await sharp(src).resize(48, 105, { fit: 'fill' }).webp({ quality: 60 }).toFile(p('public/capturas/mini', `${n}.webp`))
    medios.capturas[n] = { w: m.width!, h: m.height!, blur: await blur(src) }
  }
  asegura(p('assets/og'))
  await sharp(join(CAPS, 'hoy.png')).resize(330).png().toFile(p('assets/og/hoy.png'))
} else {
  console.warn('Sin carpeta de capturas (' + CAPS + '): se mantienen las de public/capturas')
  const previo = existsSync(p('data/medios.json')) ? JSON.parse(readFileSync(p('data/medios.json'), 'utf8')) : null
  if (previo) medios.capturas = previo.capturas
}

writeFileSync(p('data/medios.json'), JSON.stringify(medios, null, 1))

/* 4. recursos de la app ---------------------------------------------- */
asegura(p('public/app'))
copyFileSync(join(RES, 'files/logros/puerta-grande/miniatura.webp'), p('public/app/medalla-puerta-grande.webp'))
asegura(p('assets/og'))
for (const f of ['bodoni_black.ttf', 'bodoni_italic_bold.ttf']) copyFileSync(join(RES, 'font', f), p('assets/og', f))
if (existsSync(WEB_APP)) {
  for (const f of ['icono-192.png', 'icono-512.png']) copyFileSync(join(WEB_APP, f), p('public', f))
  copyFileSync(join(WEB_APP, 'icono-180.png'), p('app/apple-icon.png'))
  copyFileSync(join(WEB_APP, 'icono.svg'), p('app/icon.svg'))
}
console.log('listo:', readdirSync(p('public')).join(' '))
