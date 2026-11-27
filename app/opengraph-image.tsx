import { ogPortada, OG_SIZE, OG_TYPE } from '@/lib/og'

export const alt = 'Toda la temporada, tarde a tarde.'
export const size = OG_SIZE
export const contentType = OG_TYPE

export default function Imagen() {
  return ogPortada()
}
