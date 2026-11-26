import { ogPortada, OG_SIZE, OG_TYPE } from '@/lib/og'

export const alt = 'Toda la temporada, toro a toro.'
export const size = OG_SIZE
export const contentType = OG_TYPE

export default function Imagen() {
  return ogPortada()
}
