import type { Metadata } from 'next'
import Image from 'next/image'
import { CabeceraPagina } from '@/components/cabecera-pagina'
import { JsonLd } from '@/components/json-ld'
import { creditos } from '@/lib/creditos'
import { migas } from '@/lib/seo'

const titulo = 'Créditos de las fotos'
const desc = 'Autores y licencias de las fotos de plazas y toreros que se usan en la web de Tendido.'

export const metadata: Metadata = {
  title: titulo,
  description: desc,
  alternates: { canonical: '/creditos' },
  openGraph: { type: 'article', title: titulo, description: desc, url: '/creditos' },
}

export default function Page() {
  const lista = creditos()
  const m = [
    { nombre: 'Inicio', ruta: '/' },
    { nombre: 'Créditos', ruta: '/creditos' },
  ]
  return (
    <>
      <JsonLd grafo={[migas(m)]} />
      <CabeceraPagina migas={m} titulo="Créditos de las fotos">
        <p className="lead mt-5 max-w-[60ch]">
          Las fotos de plazas y toreros de esta web vienen de Wikimedia Commons y se usan con su licencia libre. Las capturas son de la app Tendido.
        </p>
      </CabeceraPagina>
      <div className="contenedor pb-24">
        <p className="mb-4 text-sm text-medio">{lista.length} fotos.</p>
        <div className="overflow-x-auto" role="region" aria-label="Tabla de créditos (se desplaza en horizontal)" tabIndex={0}>
          <table className="tabla min-w-[720px] text-[14px]">
            <caption className="sr-only">Fotos de la web, con autor, licencia y dónde aparecen</caption>
            <thead>
              <tr>
                <th scope="col" className="izq">
                  Foto
                </th>
                <th scope="col" className="izq">
                  Qué se ve
                </th>
                <th scope="col" className="izq">
                  Autor
                </th>
                <th scope="col" className="izq">
                  Licencia
                </th>
                <th scope="col" className="izq">
                  Dónde aparece
                </th>
              </tr>
            </thead>
            <tbody>
              {lista.map((c) => (
                <tr key={c.archivo}>
                  <td className="izq w-[80px]">
                    <span className="relative block h-16 w-16 overflow-hidden rounded-lg bg-superficie">
                      <Image src={c.src} alt="" fill sizes="64px" quality={50} className="object-cover" />
                    </span>
                  </td>
                  <td className="izq">{c.queSeVe}</td>
                  <td className="izq">
                    {c.urlAutor ? (
                      <a href={c.urlAutor} target="_blank" rel="noopener" className="enlace-texto">
                        {c.autor}
                      </a>
                    ) : (
                      c.autor
                    )}
                  </td>
                  <td className="izq whitespace-nowrap">
                    {c.urlLicencia ? (
                      <a href={c.urlLicencia} target="_blank" rel="noopener" className="enlace-texto">
                        {c.licencia}
                      </a>
                    ) : (
                      c.licencia
                    )}
                  </td>
                  <td className="izq text-medio">{c.donde.join(' · ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
