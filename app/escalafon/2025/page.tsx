import type { Metadata } from 'next'
import { PaginaEscalafon } from '@/components/pagina-escalafon'

const titulo = 'Escalafón taurino 2025: matadores, novilleros y rejoneadores'
const desc = 'Clasificación completa de la temporada 2025 por festejos, orejas y rabos en plazas de España, Francia y Portugal.'

export const metadata: Metadata = {
  title: { absolute: titulo },
  description: desc,
  alternates: { canonical: '/escalafon/2025' },
  openGraph: { type: 'article', title: titulo, description: desc, url: '/escalafon/2025' },
}

export default function Page() {
  return <PaginaEscalafon anio={2025} />
}
