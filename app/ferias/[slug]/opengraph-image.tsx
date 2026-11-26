import { ogInterior, OG_SIZE, OG_TYPE } from '@/lib/og'
import { repo, todasLasFerias } from '@/lib/datos'
import { masOrejas } from '@/lib/logica'

export const alt = 'Resultados de la feria'
export const size = OG_SIZE
export const contentType = OG_TYPE

export function generateStaticParams() {
  return todasLasFerias().map((f) => ({ slug: f.slug }))
}

export default async function Imagen({ params }: { params: Promise<{ slug: string }> | { slug: string } }) {
  const { slug } = await Promise.resolve(params)
  const fe = todasLasFerias().find((f) => f.slug === slug)!
  const n = fe.festejos.length
  const mo = masOrejas(repo(), fe)
  return ogInterior({
    eyebrow: `${fe.nombre} · ${fe.plaza.ciudad}`,
    titulo: `${fe.nombre} ${fe.anio}`,
    dato: `${n === 1 ? '1 festejo' : `${n} festejos`}${mo !== '—' ? ` · Más orejas: ${mo.replace(/ · (\d+)$/, '')}` : ''}`,
  })
}
