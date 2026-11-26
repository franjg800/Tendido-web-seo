'use client'

import * as React from 'react'
import dynamic from 'next/dynamic'
import type { FocusRailItem } from './focus-rail'

const FocusRail = dynamic(() => import('./focus-rail').then((m) => m.FocusRail), { ssr: false })
const FloatingPaths = dynamic(() => import('./floating-paths'), { ssr: false })

/** Monta los hijos interactivos cuando el bloque está a `margen` px de entrar en pantalla. */
function useCerca<T extends HTMLElement>(margen = 600) {
  const ref = React.useRef<T>(null)
  const [cerca, setCerca] = React.useState(false)
  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setCerca(true)
          io.disconnect()
        }
      },
      { rootMargin: `${margen}px 0px` },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [margen])
  return [ref, cerca] as const
}

/**
 * Carrusel diferido (§7.1.3): el servidor pinta el estado inicial (children) y
 * motion + el carrusel interactivo se cargan al acercarse a la pantalla.
 */
export function FocusRailDiferido({ children, ...props }: { children: React.ReactNode; items: FocusRailItem[]; initialIndex: number; href: string }) {
  const [ref, cerca] = useCerca<HTMLDivElement>()
  const [listo, setListo] = React.useState(false)
  const interactivo = React.useRef<HTMLDivElement>(null)
  const foco = React.useRef<string | null>(null)
  // Si el foco del teclado está en el carrusel estático cuando se cambia por el interactivo,
  // se pasa al elemento equivalente (si no, se perdería al desmontar el estático).
  const alListo = React.useCallback(() => {
    const a = document.activeElement
    if (a && a !== ref.current && ref.current?.contains(a)) foco.current = a.closest('.rail-control') ? '.rail-control a' : '.rail-escena'
    setListo(true)
  }, [ref])
  React.useEffect(() => {
    if (!listo || !foco.current) return
    interactivo.current?.querySelector<HTMLElement>(foco.current)?.focus({ preventScroll: true })
    foco.current = null
  }, [listo])
  return (
    <div ref={ref}>
      {cerca && (
        <div ref={interactivo} style={listo ? undefined : { display: 'none' }}>
          <FocusRail {...props} onListo={alListo} />
        </div>
      )}
      {!listo && children}
    </div>
  )
}

export function LineasFlotantes() {
  const [ref, cerca] = useCerca<HTMLDivElement>(300)
  return (
    <div ref={ref} className="absolute inset-0">
      {cerca && <FloatingPaths />}
    </div>
  )
}
