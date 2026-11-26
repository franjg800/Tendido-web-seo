import medios from '@/data/medios.json'
import { FOTOS_FIJAS } from './fotos-fijas'

type Medio = { w: number; h: number; blur?: string }
const M = medios as { fotos: Record<string, Medio>; avatares: Record<string, Medio>; capturas: Record<string, Medio> }

export const medioFoto = (archivo: string) => M.fotos[archivo]
export const medioAvatar = (archivo: string) => M.avatares[archivo]
export const medioCaptura = (nombre: string) => M.capturas[nombre] ?? { w: 824, h: 1800 }
export const fotoFija = (id: string) => {
  const f = FOTOS_FIJAS.find((x) => x.id === id)
  if (!f) throw new Error('Foto fija desconocida ' + id)
  return f
}
