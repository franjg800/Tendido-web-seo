'use client'
import { useSyncExternalStore } from 'react'

let abierto = false
const oyentes = new Set<() => void>()

export function ponerMenu(v: boolean) {
  abierto = v
  oyentes.forEach((f) => f())
}
export function useMenuAbierto() {
  return useSyncExternalStore(
    (f) => {
      oyentes.add(f)
      return () => oyentes.delete(f)
    },
    () => abierto,
    () => false,
  )
}
