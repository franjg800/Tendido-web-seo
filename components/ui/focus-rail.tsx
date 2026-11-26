'use client'

import * as React from 'react'
import Image from 'next/image'
import { LazyMotion, m, useReducedMotion, type PanInfo } from 'motion/react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { EnlaceOro } from './boton-grana'

export type FocusRailItem = {
  id: string
  title: string
  description: string
  meta: string
  imageSrc: string
  miniSrc: string
  alt: string
  blur?: string
}

const cargarFunciones = () => import('@/lib/motion-funciones').then((r) => r.default)

const BASE_SPRING = { type: 'spring', stiffness: 300, damping: 30, mass: 1 } as const
const TAP_SPRING = { type: 'spring', stiffness: 450, damping: 18, mass: 1 } as const

/**
 * FOCUS RAIL de Fran adaptado (§3.5): motion/react con LazyMotion + domMax,
 * solo rueda horizontal, flechas del teclado, arrastre con el dedo y puntos en móvil.
 */
export function FocusRail({
  items,
  initialIndex = 0,
  href,
  onListo,
}: {
  items: FocusRailItem[]
  initialIndex?: number
  href: string
  onListo?: () => void
}) {
  const [activo, setActivo] = React.useState(initialIndex)
  const [ordenador, setOrdenador] = React.useState(false)
  const reducido = useReducedMotion()
  const ultimaRueda = React.useRef(0)
  const n = items.length
  const item = items[activo]

  const listo = React.useRef(onListo)
  React.useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const f = () => setOrdenador(mq.matches)
    f()
    listo.current?.()
    mq.addEventListener('change', f)
    return () => mq.removeEventListener('change', f)
  }, [])

  const ir = React.useCallback((d: number) => setActivo((a) => (((a + d) % n) + n) % n), [n])

  const onWheel = (e: React.WheelEvent) => {
    // Solo trackpad horizontal: no se secuestra el scroll vertical de la página.
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 20) return
    const ahora = Date.now()
    if (ahora - ultimaRueda.current < 400) return
    ultimaRueda.current = ahora
    ir(e.deltaX > 0 ? 1 : -1)
  }
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      ir(-1)
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      ir(1)
    }
  }
  const onDragEnd = (_: unknown, { offset, velocity }: PanInfo) => {
    const swipe = Math.abs(offset.x) * velocity.x
    if (swipe < -10000 || offset.x < -60) ir(1)
    else if (swipe > 10000 || offset.x > 60) ir(-1)
  }

  const paso = ordenador ? 300 : 176
  const maxDist = ordenador ? 2 : 1

  return (
    <LazyMotion features={cargarFunciones} strict>
      <div className="rail-ambiente" aria-hidden="true">
        <Image key={item.id} src={item.miniSrc} alt="" fill sizes="100vw" unoptimized />
      </div>
      <div
        className="rail-region"
        role="region"
        aria-roledescription="carrusel"
        aria-label="Pantallas de Tendido"
      >
        <m.div
          className="rail-escena"
          tabIndex={0}
          onKeyDown={onKeyDown}
          onWheel={onWheel}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          dragSnapToOrigin
          onDragEnd={onDragEnd}
          aria-describedby="rail-ayuda"
        >
          <p id="rail-ayuda" className="sr-only">
            Usa las flechas izquierda y derecha para pasar de pantalla.
          </p>
          <div className="rail-pista">
            {items.map((it, i) => {
              const rel = ((((i - activo) % n) + n + Math.floor(n / 2)) % n) - Math.floor(n / 2)
              const dist = Math.abs(rel)
              const centro = rel === 0
              const visible = dist <= maxDist
              const opacity = !visible ? 0 : centro ? 1 : dist === 1 ? 0.75 : 0.3
              const blur = centro ? 0 : dist === 1 ? 3 : 8
              const brillo = centro ? 1 : dist === 1 ? 0.6 : 0.5
              const instantaneo = reducido || !visible
              return (
                <m.div
                  key={it.id}
                  role="group"
                  aria-roledescription="pantalla"
                  aria-label={`${i + 1} de ${n}: ${it.title}`}
                  aria-hidden={!centro}
                  className="rail-tarjeta"
                  data-centro={centro}
                  style={{ zIndex: 10 - dist, pointerEvents: visible ? 'auto' : 'none' }}
                  initial={false}
                  animate={{
                    x: rel * paso,
                    z: -dist * 180,
                    scale: centro ? 1 : 0.85,
                    rotateY: rel * -20,
                    opacity,
                    filter: `blur(${blur}px) brightness(${brillo})`,
                  }}
                  transition={
                    instantaneo
                      ? { duration: 0, opacity: { duration: reducido ? 0.15 : 0 } }
                      : { ...BASE_SPRING, scale: TAP_SPRING }
                  }
                  onClick={() => {
                    if (!centro && visible) ir(rel)
                  }}
                >
                  <Image
                    src={it.imageSrc}
                    alt={it.alt}
                    fill
                    sizes="(min-width: 1024px) 246px, 204px"
                    quality={80}
                    loading={i === initialIndex ? 'eager' : 'lazy'}
                    placeholder={it.blur ? 'blur' : 'empty'}
                    blurDataURL={it.blur}
                    draggable={false}
                  />
                </m.div>
              )
            })}
          </div>
        </m.div>

        <div className="contenedor rail-info">
          <div className="rail-texto" aria-live="polite" aria-atomic="true">
            <div key={item.id} className="rail-texto-entra">
              <p className="eyebrow">{item.meta}</p>
              <h3 className="t-h3">{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </div>
          <div className="rail-control">
            <div className="pildora">
              <button type="button" onClick={() => ir(-1)} aria-label="Pantalla anterior">
                <ChevronLeft aria-hidden="true" />
              </button>
              <span aria-hidden="true">
                {activo + 1} / {n}
              </span>
              <button type="button" onClick={() => ir(1)} aria-label="Pantalla siguiente">
                <ChevronRight aria-hidden="true" />
              </button>
            </div>
            <EnlaceOro href={href}>Verlo en Tendido</EnlaceOro>
          </div>
        </div>
        <div className="puntos">
          {items.map((it, i) => (
            <button key={it.id} type="button" aria-label={`Ir a la pantalla ${i + 1}: ${it.title}`} aria-current={i === activo} onClick={() => setActivo(i)}>
              <i />
            </button>
          ))}
        </div>
      </div>
    </LazyMotion>
  )
}
