import Image from 'next/image'
import { repo } from '@/lib/datos'
import { medioAvatar } from '@/lib/medios'
import { num, primeraLibre, type Linea } from '@/lib/logica'

function iniciales(nombre: string) {
  const p = nombre.split(/\s+/).filter((x) => /^[A-ZÁÉÍÓÚÑ]/.test(x))
  return ((p[0]?.[0] ?? '') + (p[1]?.[0] ?? '')).toUpperCase()
}

export function Avatar({ id, nombre }: { id: string; nombre: string }) {
  const f = primeraLibre(repo().toreros.get(id)?.fotos)
  const m = f ? medioAvatar(f.archivo) : undefined
  return (
    <span className="avatar" aria-hidden="true">
      {f && m ? <Image src={`/fotos/avatar/${f.archivo}`} alt="" fill sizes="32px" quality={72} /> : iniciales(nombre)}
    </span>
  )
}

/** Tabla del escalafón (§3.7): HTML real, puesto en Bodoni oro, barra de orejas como en la app. */
export function TablaEscalafon({ lineas, caption, filasMovil }: { lineas: Linea[]; caption: string; filasMovil?: number }) {
  const max = Math.max(1, ...lineas.map((l) => l.orejas))
  return (
    <table className="tabla">
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr>
          <th scope="col">Puesto</th>
          <th scope="col" className="izq">
            Torero
          </th>
          <th scope="col">
            <abbr title="Festejos" className="no-underline lg:hidden">
              Fest.
            </abbr>
            <span className="hidden lg:inline">Festejos</span>
          </th>
          <th scope="col">Orejas</th>
          <th scope="col" className="solo-ordenador">
            Rabos
          </th>
          <th scope="col" className="solo-ordenador">
            A hombros
          </th>
        </tr>
      </thead>
      <tbody>
        {lineas.map((l, i) => (
          <tr key={l.id} className={filasMovil !== undefined && i >= filasMovil ? 'hidden lg:table-row' : undefined}>
            <td className="puesto">{i + 1}</td>
            <td className="izq">
              <div className="flex items-center gap-3">
                <Avatar id={l.id} nombre={l.nombre} />
                <div className="min-w-0">
                  <span className="fuerte block leading-tight">{l.nombre}</span>
                  <span className="solo-movil block text-[12.5px] leading-tight text-medio">
                    {num(l.puertasGrandes)} a hombros · {l.rabos === 1 ? '1 rabo' : `${num(l.rabos)} rabos`}
                  </span>
                  <div className="barra" aria-hidden="true">
                    <i style={{ width: `${(l.orejas / max) * 100}%` }} />
                  </div>
                </div>
              </div>
            </td>
            <td className="num fuerte">{num(l.festejos)}</td>
            <td className="num oro">{num(l.orejas)}</td>
            <td className="num medio solo-ordenador">{num(l.rabos)}</td>
            <td className="num medio solo-ordenador">{num(l.puertasGrandes)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
