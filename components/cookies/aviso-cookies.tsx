'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ABRIR, guardar, leer } from '@/lib/consentimiento'

/**
 * Aviso de cookies. Aceptar y rechazar tienen el mismo peso (guía de la AEPD), hay panel por finalidad,
 * no bloquea el acceso y se puede reabrir desde el pie. Las cookies necesarias no piden permiso.
 */
export function AvisoCookies() {
  const [visible, setVisible] = useState(false)
  const [ajustes, setAjustes] = useState(false)
  const [analitica, setAnalitica] = useState(false)
  const [terceros, setTerceros] = useState(false)
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const c = leer()
    if (!c) {
      // Pequeña espera para no competir con el LCP de la portada
      const t = window.setTimeout(() => setVisible(true), 900)
      return () => window.clearTimeout(t)
    }
    setAnalitica(c.analitica)
    setTerceros(c.terceros)
  }, [])

  useEffect(() => {
    const abrir = () => {
      const c = leer()
      setAnalitica(!!c?.analitica)
      setTerceros(!!c?.terceros)
      setAjustes(true)
      setVisible(true)
    }
    window.addEventListener(ABRIR, abrir)
    return () => window.removeEventListener(ABRIR, abrir)
  }, [])

  useEffect(() => {
    if (visible && ajustes) ref.current?.focus()
  }, [visible, ajustes])

  if (!visible) return null
  const cerrar = (a: boolean, t: boolean) => {
    guardar(a, t)
    setVisible(false)
    setAjustes(false)
  }

  return (
    <section
      ref={ref}
      tabIndex={-1}
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookies-t"
      className="cookies cristal"
      onKeyDown={(e) => e.key === 'Escape' && ajustes && setAjustes(false)}
    >
      <h2 id="cookies-t" className="cookies-t">
        Tu privacidad
      </h2>
      {!ajustes ? (
        <p className="cookies-p">
          Usamos cookies propias necesarias para que Tendido funcione y, si nos dejas, otras de medición y de terceros. Tú decides.{' '}
          <Link href="/cookies" className="enlace-texto">
            Más información
          </Link>
        </p>
      ) : (
        <div className="cookies-ajustes">
          <Opcion titulo="Necesarias" texto="Mantienen tu sesión y tus preferencias. Siempre activas." fija />
          <Opcion titulo="Medición" texto="Google Analytics y Vercel Analytics: cuántas personas visitan la web y qué páginas usan." valor={analitica} cambiar={setAnalitica} />
          <Opcion titulo="Anuncios y contenido de terceros" texto="Publicidad y vídeos incrustados, si se activan en el futuro." valor={terceros} cambiar={setTerceros} />
        </div>
      )}
      <div className="cookies-botones">
        <button type="button" className="boton glass-button" onClick={() => cerrar(false, false)}>
          Rechazar
        </button>
        {ajustes ? (
          <button type="button" className="boton glass-button" onClick={() => cerrar(analitica, terceros)}>
            Guardar elección
          </button>
        ) : (
          <button type="button" className="boton glass-button" onClick={() => setAjustes(true)}>
            Ajustes
          </button>
        )}
        <button type="button" className="boton glass-button" onClick={() => cerrar(true, true)}>
          Aceptar
        </button>
      </div>
    </section>
  )
}

function Opcion({ titulo, texto, valor, cambiar, fija }: { titulo: string; texto: string; valor?: boolean; cambiar?: (v: boolean) => void; fija?: boolean }) {
  return (
    <label className="cookies-op">
      <span>
        <b>{titulo}</b>
        <small>{texto}</small>
      </span>
      <input type="checkbox" checked={fija ? true : !!valor} disabled={fija} onChange={(e) => cambiar?.(e.target.checked)} />
    </label>
  )
}
