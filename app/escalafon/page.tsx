import type { Metadata } from 'next'
import { PaginaEscalafon } from '@/components/pagina-escalafon'
import { repo } from '@/lib/datos'
import { descripcion } from '@/lib/seo'
import { num } from '@/lib/logica'

export function generateMetadata(): Metadata {
  const l = repo().escalafon(2026, 'matador')[0]
  const titulo = 'Escalafón taurino 2026: matadores, novilleros y rejoneadores'
  const desc = descripcion(
    `Clasificación 2026 por festejos, orejas y rabos en plazas de España, Francia y Portugal. Lidera ${l.nombre} con ${num(l.festejos)} tardes. Actualizado.`,
  )
  return {
    title: { absolute: titulo },
    description: desc,
    alternates: { canonical: '/escalafon' },
    openGraph: { type: 'article', title: titulo, description: desc, url: '/escalafon' },
  }
}

export default function Page() {
  return <PaginaEscalafon anio={2026} />
}
