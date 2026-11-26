import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { EnlaceOro } from './boton-grana'
import type { FocusRailItem } from './focus-rail'

/**
 * HTML de servidor del carrusel (estado inicial), sin JS de motion: es lo que ve Google,
 * lo que se ve sin JavaScript (fila con scroll-snap) y lo que se pinta antes de hidratar.
 */
export function RailEstatico({ items, initialIndex, href }: { items: FocusRailItem[]; initialIndex: number; href: string }) {
  const n = items.length
  const item = items[initialIndex]
  return (
    <>
      <div className="rail-ambiente" aria-hidden="true">
        <Image src={item.miniSrc} alt="" fill sizes="100vw" unoptimized />
      </div>
      <div className="rail-region" role="region" aria-roledescription="carrusel" aria-label="Pantallas de Tendido">
        <div className="rail-escena">
          <div className="rail-pista">
            {items.map((it, i) => {
              const rel = ((((i - initialIndex) % n) + n + Math.floor(n / 2)) % n) - Math.floor(n / 2)
              const dist = Math.abs(rel)
              const centro = rel === 0
              return (
                <div
                  key={it.id}
                  role="group"
                  aria-roledescription="pantalla"
                  aria-label={`${i + 1} de ${n}: ${it.title}`}
                  className="rail-tarjeta rail-estatica"
                  data-centro={centro}
                  data-dist={dist}
                  style={
                    {
                      '--rel': rel,
                      zIndex: 10 - dist,
                      transform: `translateX(calc(var(--paso) * ${rel})) translateZ(${-dist * 180}px) rotateY(${rel * -20}deg) scale(${centro ? 1 : 0.85})`,
                      filter: centro ? undefined : `blur(${dist === 1 ? 3 : 8}px) brightness(${dist === 1 ? 0.6 : 0.5})`,
                      opacity: centro ? 1 : dist === 1 ? 0.75 : dist === 2 ? 0.3 : 0,
                    } as React.CSSProperties
                  }
                >
                  <Image
                    src={it.imageSrc}
                    alt={it.alt}
                    fill
                    sizes="(min-width: 1024px) 246px, 204px"
                    quality={80}
                    loading={centro ? 'eager' : 'lazy'}
                    placeholder={it.blur ? 'blur' : 'empty'}
                    blurDataURL={it.blur}
                  />
                </div>
              )
            })}
          </div>
        </div>
        <div className="contenedor rail-info">
          <div className="rail-texto">
            <p className="eyebrow">{item.meta}</p>
            <h3 className="t-h3">{item.title}</h3>
            <p>{item.description}</p>
          </div>
          <div className="rail-control">
            <div className="pildora">
              <button type="button" aria-label="Pantalla anterior" disabled>
                <ChevronLeft aria-hidden="true" />
              </button>
              <span aria-hidden="true">
                {initialIndex + 1} / {n}
              </span>
              <button type="button" aria-label="Pantalla siguiente" disabled>
                <ChevronRight aria-hidden="true" />
              </button>
            </div>
            <EnlaceOro href={href}>Verlo en Tendido</EnlaceOro>
          </div>
        </div>
        <div className="puntos" aria-hidden="true">
          {items.map((it, i) => (
            <button key={it.id} type="button" tabIndex={-1} aria-current={i === initialIndex}>
              <i />
            </button>
          ))}
        </div>
      </div>
    </>
  )
}
