import Link from 'next/link'
import { Flecha } from './iconos'
import { masOrejas, num, rangoCorto, type Feria } from '@/lib/logica'
import { repo } from '@/lib/datos'

export function CabeceraFerias() {
  return (
    <div className="feria-cabecera" aria-hidden="true">
      <span>Fechas</span>
      <span>Feria</span>
      <span>Plaza</span>
      <span className="text-right">Festejos</span>
      <span>Más orejas</span>
    </div>
  )
}

/** Fila editorial de feria (§3.9): toda la fila es un enlace. */
export function FilaFeria({ fe, titulo: Titulo = 'span' }: { fe: Feria; titulo?: 'span' | 'h3' }) {
  const n = fe.festejos.length
  return (
    <Link href={`/ferias/${fe.slug}`} className="feria-fila">
      <span className="feria-fechas">{rangoCorto(fe.desde, fe.hasta)}</span>
      <Titulo className="feria-nombre">{fe.nombre}</Titulo>
      <span className="feria-plaza">
        {fe.plaza.nombre}, {fe.plaza.ciudad}
        <span className="feria-festejos-txt"> · {n === 1 ? '1 festejo' : `${num(n)} festejos`}</span>
      </span>
      <span className="feria-festejos num text-marfil">{num(n)}</span>
      <span className="feria-orejas">
        <span className="lg:hidden">Más orejas: </span>
        <b>{masOrejas(repo(), fe)}</b>
      </span>
      <Flecha className="flecha" />
    </Link>
  )
}
