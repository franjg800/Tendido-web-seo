'use client'

import * as React from 'react'

/**
 * Sección 5 (§3.8): en ordenador, cada móvil que pasa por el centro de la pantalla
 * activa su paso de la izquierda (IntersectionObserver, sin GSAP).
 * En móvil la medalla gira solo mientras está a la vista.
 */
export function PasaporteActivo({ children }: { children: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    const raiz = ref.current
    if (!raiz) return
    const pasos = [...raiz.querySelectorAll<HTMLElement>('.paso')]
    const telefonos = [...raiz.querySelectorAll<HTMLElement>('[data-paso-telefono]')]
    const activar = (n: number) => pasos.forEach((p, i) => (p.dataset.activo = String(i === n)))
    activar(0)
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) if (e.isIntersecting) activar(Number((e.target as HTMLElement).dataset.pasoTelefono))
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    telefonos.forEach((t) => io.observe(t))

    const medalla = raiz.querySelector<HTMLElement>('.medalla-gira')
    const io2 = new IntersectionObserver(([e]) => {
      if (medalla) medalla.dataset.quieta = String(!e.isIntersecting)
    })
    if (medalla) io2.observe(medalla)
    return () => {
      io.disconnect()
      io2.disconnect()
    }
  }, [])
  return <div ref={ref}>{children}</div>
}

/** Notificaciones en cascada: entran una vez al llegar a la pantalla. */
export function Cascada({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [visto, setVisto] = React.useState(false)
  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisto(true)
          io.disconnect()
        }
      },
      { threshold: 0.3 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className={`avisos-cascada ${className ?? ''}`} data-visto={visto}>
      {children}
    </div>
  )
}
