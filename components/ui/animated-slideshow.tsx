'use client'

import * as React from 'react'
import Image from 'next/image'

export type Diapositiva = {
  id: string
  nombre: string
  detalle: string
  src: string
  ancho: number
  alto: number
  blur?: string
  alt: string
  pie: string
  autor: string
  urlAutor: string | null
  licencia: string
  urlLicencia: string | null
}

/** Las letras que suben (TextStaggerHover), con transiciones CSS. */
function Letras({ texto }: { texto: string }) {
  return (
    <span className="letras" aria-hidden="true">
      {[...texto].map((c, i) => (
        <span key={i} className="letra" style={{ '--i': i } as React.CSSProperties}>
          <span>{c === ' ' ? ' ' : c}</span>
          <span>{c === ' ' ? ' ' : c}</span>
        </span>
      ))}
    </span>
  )
}

/**
 * ANIMATED SLIDESHOW de Fran adaptado (§3.6): botones con aria-pressed, activación con
 * ratón, foco y toque, recorte de arriba abajo (800 ms) y autoplay solo en móvil.
 */
export function HoverSlider({ items, idFigura = 'plazas-figura' }: { items: Diapositiva[]; idFigura?: string }) {
  const [activa, setActiva] = React.useState(0)
  const [previa, setPrevia] = React.useState<number | null>(null)
  const [cargadas, setCargadas] = React.useState<Set<number>>(() => new Set([0]))
  const [auto, setAuto] = React.useState(false)
  const parado = React.useRef(false)
  const raiz = React.useRef<HTMLDivElement>(null)

  const cambiar = React.useCallback((i: number) => {
    setActiva((a) => {
      if (a !== i) setPrevia(a)
      return i
    })
    setCargadas((s) => (s.has(i) ? s : new Set(s).add(i)))
  }, [])

  // Tras la primera, el resto se carga en diferido cuando el navegador está libre.
  React.useEffect(() => {
    const el = raiz.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setCargadas(new Set(items.map((_, i) => i)))
          io.disconnect()
        }
      },
      { rootMargin: '200px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [items])

  // Autoplay: solo en móvil, sin reduced-motion, con la sección a la vista; se para al primer toque.
  React.useEffect(() => {
    const el = raiz.current
    if (!el) return
    const mq = window.matchMedia('(max-width: 1023px) and (prefers-reduced-motion: no-preference)')
    if (!mq.matches) return
    const io = new IntersectionObserver(([e]) => setAuto(e.isIntersecting && !parado.current), { threshold: 0.5 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  React.useEffect(() => {
    if (!auto) return
    const t = window.setTimeout(() => cambiar((activa + 1) % items.length), 5000)
    return () => window.clearTimeout(t)
  }, [auto, activa, items.length, cambiar])

  const parar = () => {
    parado.current = true
    setAuto(false)
  }

  const it = items[activa]
  return (
    <div ref={raiz} onTouchStart={parar} onPointerDown={parar}>
      <figure id={idFigura} className="plazas-foto" aria-live="polite">
        {items.map((d, i) => (
          <div key={d.id} className="plazas-capa" data-activa={i === activa} data-saliendo={i === previa && i !== activa}>
            {cargadas.has(i) && (
              <Image
                src={d.src}
                alt={d.alt}
                fill
                sizes="(min-width: 1024px) 62vw, calc(100vw - 40px)"
                quality={72}
                loading="lazy"
                fetchPriority={i === 0 ? 'low' : undefined}
                placeholder={d.blur ? 'blur' : 'empty'}
                blurDataURL={d.blur}
                aria-hidden={i !== activa}
              />
            )}
          </div>
        ))}
        <figcaption className="plazas-pie">
          <b>{it.pie}</b>
          Foto:{' '}
          {it.urlAutor ? (
            <a href={it.urlAutor} target="_blank" rel="noopener">
              {it.autor}
            </a>
          ) : (
            it.autor
          )}{' '}
          ·{' '}
          {it.urlLicencia ? (
            <a href={it.urlLicencia} target="_blank" rel="noopener">
              {it.licencia}
            </a>
          ) : (
            it.licencia
          )}
        </figcaption>
      </figure>
      <ol className="plazas-lista">
        {items.map((d, i) => (
          <li key={d.id}>
            <button
              type="button"
              className="plazas-boton"
              aria-pressed={i === activa}
              aria-controls={idFigura}
              onMouseEnter={() => cambiar(i)}
              onFocus={() => cambiar(i)}
              onClick={() => {
                parar()
                cambiar(i)
              }}
            >
              <span className="plazas-num" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="plazas-nombre">
                <span className="sr-only">{d.nombre}</span>
                <Letras texto={d.nombre} />
              </span>
              <span className="plazas-detalle">{d.detalle}</span>
            </button>
            {i === activa && <span className="plazas-progreso" data-modo={auto ? 'corre' : 'lleno'} key={`${i}-${auto}`} aria-hidden="true" />}
          </li>
        ))}
      </ol>
    </div>
  )
}
