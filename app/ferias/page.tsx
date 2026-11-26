import type { Metadata } from 'next'
import { CabeceraPagina } from '@/components/cabecera-pagina'
import { CabeceraFerias, FilaFeria } from '@/components/fila-feria'
import { LlamadaFinal } from '@/components/llamada-final'
import { JsonLd } from '@/components/json-ld'
import { EnlaceOro } from '@/components/ui/boton-grana'
import { feriasDe } from '@/lib/datos'
import { fotoFija } from '@/lib/medios'
import { nombreMes, num, type Feria } from '@/lib/logica'
import { descripcion, migas, url } from '@/lib/seo'

export function generateMetadata(): Metadata {
  const n = feriasDe(2026).length
  const titulo = 'Ferias taurinas 2026: fechas, plazas y triunfadores'
  const desc = descripcion(
    `Las ${num(n)} ferias taurinas de 2026, de Fallas al Pilar, con sus fechas, su plaza y quién cortó más orejas. Resultados toro a toro de cada tarde.`,
  )
  return {
    title: titulo,
    description: desc,
    alternates: { canonical: '/ferias' },
    openGraph: { type: 'article', title: titulo, description: desc, url: '/ferias' },
  }
}

function porMes(ferias: Feria[]) {
  const m = new Map<number, Feria[]>()
  for (const f of ferias) {
    const mes = Number(f.desde.slice(5, 7))
    m.set(mes, [...(m.get(mes) ?? []), f])
  }
  return [...m.entries()].sort((a, b) => a[0] - b[0])
}
const Mes = (n: number) => nombreMes(n)[0].toUpperCase() + nombreMes(n).slice(1)

export default function Page() {
  const f26 = feriasDe(2026)
  const f25 = feriasDe(2025)
  const f11 = fotoFija('F11')
  const grafo = [
    migas([
      { nombre: 'Inicio', ruta: '/' },
      { nombre: 'Ferias', ruta: '/ferias' },
    ]),
    {
      '@type': 'ItemList',
      name: 'Ferias taurinas 2026',
      numberOfItems: f26.length,
      itemListElement: f26.map((f, i) => ({ '@type': 'ListItem', position: i + 1, url: url(`/ferias/${f.slug}`), name: `${f.nombre} ${f.anio}` })),
    },
  ]
  return (
    <>
      <JsonLd grafo={grafo} />
      <CabeceraPagina
        migas={[
          { nombre: 'Inicio', ruta: '/' },
          { nombre: 'Ferias', ruta: '/ferias' },
        ]}
        titulo="Ferias taurinas 2026"
        foto={{ archivo: f11.archivo, alt: f11.alt, texto: 'Joselito Adame en Mont-de-Marsan, 2014' }}
      >
        <p className="lead mt-5 max-w-[60ch]">
          Las {num(f26.length)} ferias de la temporada 2026 con sus fechas, su plaza y quién cortó más orejas. Toca una para ver todas sus tardes, toro a toro.
        </p>
      </CabeceraPagina>
      <div className="contenedor pb-20">
        <CabeceraFerias />
        {porMes(f26).map(([mes, fs]) => (
          <section key={mes} aria-labelledby={`mes-${mes}`} className="mt-10 first:mt-4">
            <h2 id={`mes-${mes}`} className="t-h3 mb-4">
              {Mes(mes)}
            </h2>
            {fs.map((fe) => (
              <FilaFeria key={fe.slug} fe={fe} />
            ))}
          </section>
        ))}

        <section aria-labelledby="ferias-2025" className="mt-20 border-t border-linea pt-12 lg:mt-28">
          <h2 id="ferias-2025" className="t-h2">
            Ferias de 2025
          </h2>
          <p className="lead mt-3">{num(f25.length)} ferias, con los resultados de todas sus tardes.</p>
          <div className="faq mt-8 border-t border-linea">
            {porMes(f25).map(([mes, fs]) => (
              <details key={mes}>
                <summary>
                  <h3>
                    {Mes(mes)} de 2025 <span className="font-sans text-base font-normal text-medio">· {fs.length === 1 ? '1 feria' : `${fs.length} ferias`}</span>
                  </h3>
                  <span className="mas" aria-hidden="true" />
                </summary>
                <div className="pb-6">
                  {fs.map((fe) => (
                    <FilaFeria key={fe.slug} fe={fe} />
                  ))}
                </div>
              </details>
            ))}
          </div>
          <EnlaceOro href="/escalafon" className="mt-8">
            Escalafón taurino 2026
          </EnlaceOro>
        </section>
      </div>
      <LlamadaFinal lineas={false} />
    </>
  )
}
