import Link from 'next/link'
import { CabeceraPagina } from './cabecera-pagina'
import { TablaEscalafon } from './tabla-escalafon'
import { LlamadaFinal } from './llamada-final'
import { JsonLd } from './json-ld'
import { EnlaceOro } from './ui/boton-grana'
import { cifras, repo } from '@/lib/datos'
import { fotoFija } from '@/lib/medios'
import { fechaLarga } from '@/lib/logica'
import { FILAS_ESCALAFON } from '@/lib/fotos-fijas'
import { migas as migasLd, url } from '@/lib/seo'

const CATS = [
  { tipo: 'matador', id: 'matadores', h2: 'Matadores de toros', chip: 'Matadores', ld: 'matadores' },
  { tipo: 'novillero', id: 'novilleros', h2: 'Novilleros', chip: 'Novilleros', ld: 'novilleros' },
  { tipo: 'rejoneador', id: 'rejoneadores', h2: 'Rejoneadores', chip: 'Rejoneadores', ld: 'rejoneadores' },
] as const

export function PaginaEscalafon({ anio }: { anio: number }) {
  const r = repo()
  const { generado } = cifras()
  const ruta = anio === 2026 ? '/escalafon' : `/escalafon/${anio}`
  const otro = anio === 2026 ? 2025 : 2026
  const f9 = fotoFija('F9')
  const tablas = CATS.map((c) => ({ ...c, lineas: r.escalafon(anio, c.tipo).slice(0, FILAS_ESCALAFON) }))
  const migas = [
    { nombre: 'Inicio', ruta: '/' },
    ...(anio === 2026 ? [{ nombre: 'Escalafón', ruta: '/escalafon' }] : [{ nombre: 'Escalafón', ruta: '/escalafon' }, { nombre: String(anio), ruta }]),
  ]
  const grafo = [
    migasLd(migas),
    ...tablas.map((t) => ({
      '@type': 'ItemList',
      name: `Escalafón de ${t.ld} ${anio}`,
      url: url(`${ruta}#${t.id}`),
      itemListOrder: 'https://schema.org/ItemListOrderDescending',
      numberOfItems: t.lineas.length,
      itemListElement: t.lineas.map((l, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Person', name: l.nombre } })),
    })),
  ]
  return (
    <>
      <JsonLd grafo={grafo} />
      <CabeceraPagina migas={migas} titulo={`Escalafón taurino ${anio}`} foto={{ archivo: f9.archivo, alt: f9.alt, texto: 'Alejandro Talavante', posicion: 'center 18%' }}>
        <p className="lead mt-5 max-w-[60ch]">
          Clasificación de matadores, novilleros y rejoneadores en la temporada {anio} en plazas de España, Francia y Portugal, ordenada por festejos
          toreados y, a igualdad, por orejas y rabos. Datos actualizados el {fechaLarga(generado)}.
        </p>
      </CabeceraPagina>
      <div className="contenedor pb-20">
        <nav aria-label="Categorías" className="chips">
          {tablas.map((t) => (
            <a key={t.id} href={`#${t.id}`} className="chip">
              {t.chip}
            </a>
          ))}
        </nav>
        {tablas.map((t) => (
          <section key={t.id} id={t.id} aria-labelledby={`${t.id}-h`} className="mt-14 lg:mt-20">
            <h2 id={`${t.id}-h`} className="t-h2">
              {t.h2}
            </h2>
            <p className="mt-2 text-medio">
              {t.lineas.length < FILAS_ESCALAFON ? `Los ${t.lineas.length} de la temporada.` : `Los ${FILAS_ESCALAFON} primeros.`}
            </p>
            <div className="mt-6 lg:max-w-[920px]">
              <TablaEscalafon lineas={t.lineas} caption={`Escalafón de ${t.ld} ${anio} en plazas de Europa`} />
            </div>
          </section>
        ))}
        <section aria-labelledby="calculo-h" className="mt-16 max-w-[62ch] border-t border-linea pt-10 lg:mt-24">
          <h2 id="calculo-h" className="t-h3">
            Cómo se calcula
          </h2>
          <p className="mt-4 text-medio">
            Cuenta cada festejo de la temporada en plazas de España, Francia y Portugal, salvo festivales. El orden es por festejos toreados; a igualdad, por
            orejas y después por rabos. Una salida a hombros es una tarde con dos orejas o más.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-8">
            <EnlaceOro href={otro === 2026 ? '/escalafon' : `/escalafon/${otro}`}>Ver el escalafón de {otro}</EnlaceOro>
            <EnlaceOro href="/ferias">Ferias taurinas {anio}</EnlaceOro>
          </div>
          <p className="mt-4 text-sm text-medio">
            Fotos de los toreros: <Link href="/creditos" className="enlace-texto">créditos y licencias</Link>.
          </p>
        </section>
      </div>
      <LlamadaFinal lineas={false} />
    </>
  )
}
