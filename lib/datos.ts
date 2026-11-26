import 'server-only'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { cache } from 'react'
import { crearRepo, ferias as calcularFerias, type Datos, type Feria } from './logica'

let repoMemo: ReturnType<typeof crearRepo> | null = null
let feriasMemo: Feria[] | null = null

/** Lee data/datos.json en el build (solo servidor) y memoriza el repositorio. */
export const repo = cache(() => {
  if (!repoMemo) {
    const datos = JSON.parse(readFileSync(join(process.cwd(), 'data/datos.json'), 'utf8')) as Datos
    repoMemo = crearRepo(datos)
  }
  return repoMemo
})

export const todasLasFerias = () => {
  if (!feriasMemo) feriasMemo = calcularFerias(repo())
  return feriasMemo
}

export const feriasDe = (anio: number) => todasLasFerias().filter((f) => f.anio === anio)

export function cifras() {
  const r = repo()
  const d = r.datos
  return {
    festejos: d.festejos.length,
    toreros: d.toreros.length,
    ganaderias: d.ganaderias.length,
    plazas: d.plazas.length,
    terminos: d.glosario.length,
    festejos2026: r.festejosDeTemporada(2026).length,
    ferias2026: feriasDe(2026).length,
    generado: d.generado,
  }
}
