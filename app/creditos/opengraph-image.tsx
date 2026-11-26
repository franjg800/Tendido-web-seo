import { ogInterior, OG_SIZE, OG_TYPE } from '@/lib/og'

export const alt = 'Créditos de las fotos'
export const size = OG_SIZE
export const contentType = OG_TYPE

export default function Imagen() {
  return ogInterior({ eyebrow: 'Créditos', titulo: 'Créditos de las fotos', dato: 'Fotos de Wikimedia Commons con licencias libres' })
}
