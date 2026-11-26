import Link from 'next/link'
import { FiguraFoto } from './figura-foto'

export type Miga = { nombre: string; ruta: string }

/** Cabecera de página interior (§3.14): migas, H1, entradilla y foto con su pie. */
export function CabeceraPagina({
  migas,
  titulo,
  children,
  foto,
}: {
  migas: Miga[]
  titulo: React.ReactNode
  children?: React.ReactNode
  foto?: { archivo: string; alt: string; texto?: string; posicion?: string } | null
}) {
  return (
    <header className="contenedor pt-[96px] pb-10 lg:pt-[128px] lg:pb-16">
      <div className={foto ? 'lg:grid lg:grid-cols-[1fr_360px] lg:items-end lg:gap-16' : undefined}>
        <div>
          <nav aria-label="Migas de pan">
            <ol className="migas">
              {migas.map((m, i) => (
                <li key={m.ruta} className="flex items-center gap-1.5">
                  {i < migas.length - 1 ? (
                    <>
                      <Link href={m.ruta}>{m.nombre}</Link>
                      <span aria-hidden="true">›</span>
                    </>
                  ) : (
                    <span aria-current="page">{m.nombre}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <h1 className="t-h1 mt-4 max-w-[18ch]">{titulo}</h1>
          {children}
        </div>
        {foto && (
          <FiguraFoto
            archivo={foto.archivo}
            alt={foto.alt}
            texto={foto.texto}
            sizes="(min-width: 1024px) 360px, calc(100vw - 40px)"
            marco="aspect-[16/9] lg:aspect-[4/5]"
            className="mt-8 lg:mt-0"
            priority
            posicion={foto.posicion}
          />
        )}
      </div>
    </header>
  )
}
