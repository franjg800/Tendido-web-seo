'use client'

import * as React from 'react'

/**
 * Pestañas accesibles (role=tablist). Los paneles se renderizan en el servidor;
 * cambiar de pestaña solo muestra u oculta. Sin JS se ven todos.
 */
export function Pestanas({ id, etiquetas, children, className }: { id: string; etiquetas: string[]; children: React.ReactNode[]; className?: string }) {
  const [activa, setActiva] = React.useState(0)
  const refs = React.useRef<(HTMLButtonElement | null)[]>([])
  const tecla = (e: React.KeyboardEvent, i: number) => {
    let j = i
    if (e.key === 'ArrowRight') j = (i + 1) % etiquetas.length
    else if (e.key === 'ArrowLeft') j = (i - 1 + etiquetas.length) % etiquetas.length
    else if (e.key === 'Home') j = 0
    else if (e.key === 'End') j = etiquetas.length - 1
    else return
    e.preventDefault()
    setActiva(j)
    refs.current[j]?.focus()
  }
  return (
    <div className={className}>
      <div role="tablist" aria-label="Categoría" className="chips">
        {etiquetas.map((t, i) => (
          <button
            key={t}
            ref={(el) => {
              refs.current[i] = el
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={i === activa}
            aria-controls={`${id}-panel-${i}`}
            tabIndex={i === activa ? 0 : -1}
            className="chip"
            onClick={() => setActiva(i)}
            onKeyDown={(e) => tecla(e, i)}
          >
            {t}
          </button>
        ))}
      </div>
      {children.map((c, i) => (
        <div
          key={i}
          role="tabpanel"
          id={`${id}-panel-${i}`}
          aria-labelledby={`${id}-tab-${i}`}
          data-panel-oculto={i !== activa}
          className="mt-5"
        >
          {c}
        </div>
      ))}
    </div>
  )
}
