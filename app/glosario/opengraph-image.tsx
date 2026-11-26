import { ogInterior, OG_SIZE, OG_TYPE } from '@/lib/og'
import { repo } from '@/lib/datos'

export const alt = 'Glosario taurino'
export const size = OG_SIZE
export const contentType = OG_TYPE

export default function Imagen() {
  const n = repo().datos.glosario.length
  return ogInterior({ eyebrow: 'Glosario taurino', titulo: 'Glosario taurino', dato: `${n} palabras de la plaza, explicadas sin rodeos` })
}
