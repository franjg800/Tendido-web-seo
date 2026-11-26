import { ogInterior, OG_SIZE, OG_TYPE } from '@/lib/og'
import { repo } from '@/lib/datos'
import { num } from '@/lib/logica'

export const alt = 'Escalafón taurino 2025'
export const size = OG_SIZE
export const contentType = OG_TYPE

export default function Imagen() {
  const m = repo().escalafon(2025, 'matador')
  const masOrejas = [...m].sort((a, b) => b.orejas - a.orejas)[0]
  return ogInterior({
    eyebrow: 'Escalafón 2025',
    titulo: 'Escalafón taurino 2025',
    dato: `${m[0].nombre}, ${num(m[0].festejos)} festejos · ${masOrejas.nombre}, ${num(masOrejas.orejas)} orejas`,
  })
}
