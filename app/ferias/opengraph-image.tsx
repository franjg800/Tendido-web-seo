import { ogInterior, OG_SIZE, OG_TYPE } from '@/lib/og'
import { feriasDe } from '@/lib/datos'

export const alt = 'Ferias taurinas 2026'
export const size = OG_SIZE
export const contentType = OG_TYPE

export default function Imagen() {
  const n = feriasDe(2026).length
  return ogInterior({ eyebrow: 'Ferias taurinas', titulo: 'Ferias taurinas 2026', dato: `${n} ferias, con sus triunfadores y los resultados de cada tarde` })
}
