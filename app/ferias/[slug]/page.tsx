import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CabeceraPagina } from '@/components/cabecera-pagina'
import { Avatar } from '@/components/tabla-escalafon'
import { LlamadaFinal } from '@/components/llamada-final'
import { JsonLd } from '@/components/json-ld'
import { AbrirTendido, EnlaceOro } from '@/components/ui/boton-grana'
import { repo, todasLasFerias } from '@/lib/datos'
import {
  altDePie,
  fechaConDia,
  fechaDiaMes,
  feriaNombraCiudad,
  listaY,
  num,
  paisISO,
  primeraLibre,
  resumenFeria,
  triunfadores,
  type Feria,
} from '@/lib/logica'
import { descripcion, migas, url } from '@/lib/seo'

export const dynamicParams = false

export function generateStaticParams() {
  return todasLasFerias().map((f) => ({ slug: f.slug }))
}

const buscar = (slug: string) => todasLasFerias().find((f) => f.slug === slug)

const tituloFeria = (fe: Feria) => `${fe.nombre} ${fe.anio}${feriaNombraCiudad(fe) ? '' : ` en ${fe.plaza.ciudad}`}`

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const fe = buscar((await params).slug)
  if (!fe) return {}
  const titulo = `${fe.nombre} ${fe.anio}: resultados y triunfadores`
  const n = fe.festejos.length
  const desc = descripcion(
    `${fe.nombre} ${fe.anio} en ${fe.plaza.nombre}, ${fe.plaza.ciudad}: ${n === 1 ? '1 festejo' : `${n} festejos`} del ${fechaDiaMes(fe.desde)} al ${fechaDiaMes(fe.hasta)}. Triunfadores y resultados de todas las tardes.`,
  )
  const ruta = `/ferias/${fe.slug}`
  return {
    title: titulo.length + 10 > 60 ? { absolute: titulo } : titulo,
    description: desc,
    alternates: { canonical: ruta },
    openGraph: { type: 'article', title: titulo, description: desc, url: ruta },
  }
}

function Trofeo({ texto, oro }: { texto: string; oro: boolean }) {
  return oro ? <span className="trofeo">{texto}</span> : <span className="text-medio">{texto}</span>
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const fe = buscar((await params).slug)
  if (!fe) notFound()
  const r = repo()
  const ruta = `/ferias/${fe.slug}`
  const res = resumenFeria(r, fe)
  const tri = triunfadores(r, fe)
  const foto = primeraLibre(fe.plaza.fotos)
  const delAnio = todasLasFerias().filter((f) => f.anio === fe.anio)
  const i = delAnio.findIndex((f) => f.slug === fe.slug)
  const vecinas = [...delAnio.slice(Math.max(0, i - 2), i), ...delAnio.slice(i + 1, i + 3)]
  const otroAnio = todasLasFerias().find((f) => f.anio !== fe.anio && f.nombre === fe.nombre && f.plaza.id === fe.plaza.id)
  const n = fe.festejos.length
  const iso = paisISO(fe.plaza.pais)
  const rabos = fe.festejos.reduce((a, f) => a + f.toros.reduce((b, t) => b + (t.rabos || 0), 0), 0)
  const puntos = [...fe.festejos].sort((a, b) => a.fecha.localeCompare(b.fecha)).map((f) => ({ f, o: f.toros.reduce((b, t) => b + (t.orejas || 0), 0) }))

  const listaMigas = [
    { nombre: 'Inicio', ruta: '/' },
    { nombre: 'Ferias', ruta: '/ferias' },
    { nombre: `${fe.nombre} ${fe.anio}`, ruta },
  ]
  const grafo = [
    migas(listaMigas),
    {
      '@type': 'ItemList',
      name: `Festejos de ${fe.nombre} ${fe.anio}`,
      numberOfItems: n,
      itemListElement: fe.festejos.map((f, k) => ({
        '@type': 'ListItem',
        position: k + 1,
        item: {
          '@type': 'SportsEvent',
          name: `${f.tipoTexto} · ${fe.nombre} ${fe.anio}`,
          startDate: f.fecha,
          eventStatus: 'https://schema.org/EventScheduled',
          eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
          location: {
            '@type': 'Place',
            name: fe.plaza.nombre,
            address: {
              '@type': 'PostalAddress',
              addressLocality: fe.plaza.ciudad,
              ...(fe.plaza.provincia ? { addressRegion: fe.plaza.provincia } : {}),
              ...(iso ? { addressCountry: iso } : {}),
            },
          },
          performer: f.lidiadores.map((l) => ({ '@type': 'Person', name: r.nombreLidiador(l) })),
          superEvent: { '@type': 'Event', name: `${fe.nombre} ${fe.anio}` },
          url: url(`${ruta}#festejo-${f.id}`),
        },
      })),
    },
  ]

  return (
    <>
      <JsonLd grafo={grafo} />
      <CabeceraPagina
        migas={listaMigas}
        titulo={`${tituloFeria(fe)}: resultados`}
        foto={foto ? { archivo: foto.archivo, alt: altDePie(foto.pie) || `Plaza de toros de ${fe.plaza.ciudad}` } : null}
      >
        <p className="lead mt-5">
          {fe.plaza.nombre}, {fe.plaza.ciudad} · {fe.desde === fe.hasta ? `el ${fechaDiaMes(fe.desde)}` : `del ${fechaDiaMes(fe.desde)} al ${fechaDiaMes(fe.hasta)}`} de{' '}
          {fe.anio} · {n === 1 ? '1 festejo' : `${num(n)} festejos`}
        </p>
      </CabeceraPagina>

      <div className="contenedor pb-20">
        <div className="cifras-fila lg:max-w-[720px]">
          <div>
            <b className="num">{num(res.festejos)}</b>
            <span>festejos</span>
          </div>
          <div>
            <b className="num">{num(res.orejas)}</b>
            <span>orejas</span>
          </div>
          <div>
            <b className="num">{num(rabos)}</b>
            <span>{rabos === 1 ? 'rabo' : 'rabos'}</span>
          </div>
          <div>
            <b className="num">{num(res.hombros)}</b>
            <span>{res.hombros === 1 ? 'salida a hombros' : 'salidas a hombros'}</span>
          </div>
        </div>

        {puntos.length > 1 && (
          <section aria-labelledby="mapa-tardes" className="mt-14 lg:mt-20">
            <h2 id="mapa-tardes" className="t-h2">
              La feria, tarde a tarde
            </h2>
            <div className="mt-6 rounded-[18px] bg-[#1e1915] p-5 lg:max-w-[920px]">
              <ul className="grid grid-cols-9 gap-2 sm:grid-cols-[repeat(14,minmax(0,1fr))]" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {puntos.map(({ f, o }) => (
                  <li key={f.id}>
                    <a
                      href={`#festejo-${f.id}`}
                      aria-label={`${fechaConDia(f.fecha)}: ${o === 0 ? 'sin orejas' : o === 1 ? '1 oreja' : `${o} orejas`}`}
                      className="flex aspect-square items-center justify-center rounded-full text-[12px] font-bold"
                      style={{ background: o >= 3 ? '#d6b05b' : o > 0 ? '#8a7340' : '#2e2720', color: o >= 3 ? '#1a1410' : '#f3ece0' }}
                    >
                      {o > 0 ? o : ''}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[12.5px] text-medio">Cada círculo es una tarde, con sus orejas. Toca uno para ir a ella.</p>
            </div>
          </section>
        )}

        {tri.length > 0 && (
          <section aria-labelledby="triunfadores" className="mt-14 lg:mt-20">
            <h2 id="triunfadores" className="t-h2">
              Los que más han cortado
            </h2>
            <div className="mt-6 lg:max-w-[920px]">
              <table className="tabla">
                <caption className="sr-only">Triunfadores de {fe.nombre} {fe.anio}, por orejas y rabos</caption>
                <thead>
                  <tr>
                    <th scope="col">Puesto</th>
                    <th scope="col" className="izq">
                      Torero
                    </th>
                    <th scope="col">Orejas</th>
                    <th scope="col">Rabos</th>
                    <th scope="col" className="solo-ordenador">
                      Tardes
                    </th>
                    <th scope="col" className="solo-ordenador">
                      A hombros
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {tri.map((t, k) => (
                    <tr key={t.id}>
                      <td className="puesto">{k + 1}</td>
                      <td className="izq">
                        <div className="flex items-center gap-3">
                          <Avatar id={t.id} nombre={t.nombre} />
                          <div className="min-w-0">
                            <span className="fuerte block leading-tight">{t.nombre}</span>
                            <span className="solo-movil block text-[12.5px] leading-tight text-medio">
                              {t.tardes === 1 ? '1 tarde' : `${t.tardes} tardes`}
                              {t.hombros > 0 ? ` · ${t.hombros} a hombros` : ''}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="num oro">{num(t.orejas)}</td>
                      <td className="num medio">{num(t.rabos)}</td>
                      <td className="num medio solo-ordenador">{num(t.tardes)}</td>
                      <td className="num medio solo-ordenador">{num(t.hombros)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        <section aria-labelledby="tarde-a-tarde" className="mt-14 lg:mt-20">
          <h2 id="tarde-a-tarde" className="t-h2">
            Tarde a tarde
          </h2>
          <p className="mt-3 max-w-[62ch] text-medio">
            Cómo leer los resultados: el premio es una{' '}
            <Link href="/glosario#oreja" className="enlace-texto">
              oreja
            </Link>{' '}
            o dos, y el máximo, el{' '}
            <Link href="/glosario#rabo" className="enlace-texto">
              rabo
            </Link>
            ; con dos orejas o más, el torero sale{' '}
            <Link href="/glosario#a-hombros" className="enlace-texto">
              a hombros
            </Link>
            . Un{' '}
            <Link href="/glosario#aviso" className="enlace-texto">
              aviso
            </Link>{' '}
            es la llamada de la presidencia cuando se alarga la faena, y el{' '}
            <Link href="/glosario#indulto" className="enlace-texto">
              indulto
            </Link>{' '}
            perdona la vida al toro bravo.
          </p>
          <div className="mt-8 space-y-12 lg:space-y-16">
            {fe.festejos.map((f) => {
              const gans = [...new Set(f.toros.map((t) => t.ganaderia).concat(f.ganaderias))].filter(Boolean)
              const de = f.tipo === 'novillada' ? 'Novillos de' : 'Toros de'
              return (
                <article key={f.id} id={`festejo-${f.id}`} aria-labelledby={`festejo-${f.id}-h`} className="border-t border-linea pt-6">
                  <h3 id={`festejo-${f.id}-h`} className="font-serif text-[26px] leading-tight font-bold lg:text-[32px]">
                    {fechaConDia(f.fecha)} · {f.tipoTexto}
                  </h3>
                  {gans.length > 0 && (
                    <p className="mt-2 text-medio">
                      {de}{' '}
                      {gans.map((g, k) => (
                        <span key={g}>
                          <span className="cursiva text-marfil">{r.nombreGanaderia(g)}</span>
                          {k < gans.length - 2 ? ', ' : k === gans.length - 2 ? ' y ' : ''}
                        </span>
                      ))}
                    </p>
                  )}
                  {f.toros.length > 0 ? (
                    <div className="mt-5 lg:max-w-[920px]">
                      <table className="tabla">
                        <caption className="sr-only">
                          Resultados del {fechaDiaMes(f.fecha)}: {listaY(f.lidiadores.map((l) => r.nombreLidiador(l)))}
                        </caption>
                        <thead>
                          <tr>
                            <th scope="col">Toro</th>
                            <th scope="col" className="izq">
                              Torero
                            </th>
                            <th scope="col" className="izq solo-ordenador">
                              Ganadería
                            </th>
                            <th scope="col">Resultado</th>
                          </tr>
                        </thead>
                        <tbody>
                          {f.toros.map((t) => (
                            <tr key={t.n}>
                              <td className="puesto num">{t.n}</td>
                              <td className="izq">
                                <span className="fuerte block leading-tight">{r.nombreLidiador(t.lidiador)}</span>
                                <span className="cursiva solo-movil block text-[13px] text-medio">{r.nombreGanaderia(t.ganaderia)}</span>
                              </td>
                              <td className="izq solo-ordenador">
                                <span className="cursiva text-medio">{r.nombreGanaderia(t.ganaderia)}</span>
                              </td>
                              <td>
                                <Trofeo texto={t.resultado || '—'} oro={t.orejas > 0 || t.rabos > 0 || t.clase === 'indulto'} />
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <p className="mt-4 text-medio">Terna: {listaY(f.lidiadores.map((l) => r.nombreLidiador(l)))}. Sin resultados detallados.</p>
                  )}
                </article>
              )
            })}
          </div>
        </section>

        <section aria-labelledby="sigue" className="mt-16 border-t border-linea pt-10 lg:mt-24">
          <h2 id="sigue" className="t-h3">
            Sigue esta feria en Tendido
          </h2>
          <AbrirTendido className="mt-6" />
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <nav aria-labelledby="otras">
              <p id="otras" className="eyebrow">
                Otras ferias de {fe.anio}
              </p>
              <ul className="mt-2">
                {vecinas.map((v) => (
                  <li key={v.slug}>
                    <EnlaceOro href={`/ferias/${v.slug}`}>
                      {v.nombre} {v.anio}
                      {feriaNombraCiudad(v) ? '' : `, ${v.plaza.ciudad}`}
                    </EnlaceOro>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <p className="eyebrow">Más</p>
              <ul className="mt-2">
                {otroAnio && (
                  <li>
                    <EnlaceOro href={`/ferias/${otroAnio.slug}`}>
                      {otroAnio.nombre} {otroAnio.anio}
                    </EnlaceOro>
                  </li>
                )}
                <li>
                  <EnlaceOro href={fe.anio === 2026 ? '/escalafon' : `/escalafon/${fe.anio}`}>Escalafón {fe.anio}</EnlaceOro>
                </li>
                <li>
                  <EnlaceOro href="/ferias">Todas las ferias</EnlaceOro>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
      <LlamadaFinal lineas={false} />
    </>
  )
}
