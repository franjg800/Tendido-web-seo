'use client'

import * as React from 'react'
import { Search } from 'lucide-react'

type Termino = { termino: string; slug: string; definicion: string }
type Grupo = { categoria: string; slug: string; terminos: Termino[] }

const normal = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()

/** Glosario con buscador en cliente (filtra sin recargar). Sin JS se ve completo. */
export function GlosarioLista({ grupos }: { grupos: Grupo[] }) {
  const [q, setQ] = React.useState('')
  const n = normal(q.trim())
  const filtrados = grupos
    .map((g) => ({ ...g, terminos: n ? g.terminos.filter((t) => normal(t.termino + ' ' + t.definicion).includes(n)) : g.terminos }))
    .filter((g) => g.terminos.length > 0)
  const total = filtrados.reduce((s, g) => s + g.terminos.length, 0)
  return (
    <>
      <div className="relative max-w-[560px]">
        <Search className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-tenue" aria-hidden="true" />
        <label htmlFor="buscar-termino" className="sr-only">
          Busca una palabra del glosario
        </label>
        <input
          id="buscar-termino"
          type="search"
          className="buscador"
          placeholder="Busca una palabra"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          autoComplete="off"
        />
      </div>
      <p className="sr-only" aria-live="polite">
        {n ? `${total} ${total === 1 ? 'resultado' : 'resultados'}` : ''}
      </p>
      <nav aria-label="Categorías del glosario" className="chips mt-6">
        {grupos.map((g) => (
          <a key={g.slug} href={`#${g.slug}`} className="chip">
            {g.categoria}
          </a>
        ))}
      </nav>
      {filtrados.length === 0 && <p className="mt-10 text-medio">No hay ninguna palabra con «{q}».</p>}
      {filtrados.map((g) => (
        <section key={g.slug} id={g.slug} aria-labelledby={`${g.slug}-h`} className="mt-14">
          <h2 id={`${g.slug}-h`} className="t-h2">
            {g.categoria}
          </h2>
          <dl className="glosario-dl mt-4 max-w-[760px]">
            {g.terminos.map((t) => (
              <React.Fragment key={t.slug}>
                <dt id={t.slug}>{t.termino}</dt>
                <dd>{t.definicion}</dd>
              </React.Fragment>
            ))}
          </dl>
        </section>
      ))}
    </>
  )
}
