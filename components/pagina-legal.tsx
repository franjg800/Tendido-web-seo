import { CabeceraPagina } from '@/components/cabecera-pagina'
import { JsonLd } from '@/components/json-ld'
import { ACTUALIZADO } from '@/lib/legal'
import { migas } from '@/lib/seo'

export function PaginaLegal({ titulo, ruta, intro, children }: { titulo: string; ruta: string; intro: string; children: React.ReactNode }) {
  const m = [
    { nombre: 'Inicio', ruta: '/' },
    { nombre: titulo, ruta },
  ]
  return (
    <>
      <JsonLd grafo={[migas(m)]} />
      <CabeceraPagina migas={m} titulo={titulo}>
        <p className="lead mt-5 max-w-[60ch]">{intro}</p>
        <p className="mt-3 text-sm text-tenue">Última actualización: {ACTUALIZADO}</p>
      </CabeceraPagina>
      <div className="contenedor legal pb-24">{children}</div>
    </>
  )
}
