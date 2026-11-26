import type { Metadata } from 'next'
import { CabeceraPagina } from '@/components/cabecera-pagina'
import { GlosarioLista } from '@/components/glosario-lista'
import { LlamadaFinal } from '@/components/llamada-final'
import { JsonLd } from '@/components/json-ld'
import { repo } from '@/lib/datos'
import { fotoFija } from '@/lib/medios'
import { num, slugify } from '@/lib/logica'
import { descripcion, migas, url } from '@/lib/seo'

export function generateMetadata(): Metadata {
  const n = repo().datos.glosario.length
  const titulo = `Glosario taurino: ${num(n)} palabras de la plaza explicadas`
  const desc = descripcion(
    `Qué es una verónica, el volapié o el pañuelo azul. ${num(n)} términos taurinos de la plaza, el toro, la lidia y los trofeos, explicados sin rodeos.`,
  )
  return {
    title: titulo.length + 10 > 60 ? { absolute: titulo } : titulo,
    description: desc,
    alternates: { canonical: '/glosario' },
    openGraph: { type: 'article', title: titulo, description: desc, url: '/glosario' },
  }
}

export default function Page() {
  const g = repo().datos.glosario
  const cats = [...new Set(g.map((t) => t.categoria))]
  const grupos = cats.map((c) => ({
    categoria: c,
    slug: 'cat-' + slugify(c),
    terminos: g.filter((t) => t.categoria === c).map((t) => ({ termino: t.termino, slug: slugify(t.termino), definicion: t.definicion })),
  }))
  const f10 = fotoFija('F10')
  const lista = [
    { nombre: 'Inicio', ruta: '/' },
    { nombre: 'Glosario', ruta: '/glosario' },
  ]
  const grafo = [
    migas(lista),
    {
      '@type': 'DefinedTermSet',
      '@id': url('/glosario'),
      name: 'Glosario taurino',
      inLanguage: 'es-ES',
      hasDefinedTerm: g.map((t) => ({
        '@type': 'DefinedTerm',
        name: t.termino,
        description: t.definicion,
        url: url(`/glosario#${slugify(t.termino)}`),
        inDefinedTermSet: url('/glosario'),
      })),
    },
  ]
  return (
    <>
      <JsonLd grafo={grafo} />
      <CabeceraPagina migas={lista} titulo="Glosario taurino" foto={{ archivo: f10.archivo, alt: f10.alt, texto: 'Sánchez Vara en Céret, 2022' }}>
        <p className="cursiva mt-5 text-[22px] leading-snug text-medio lg:text-[28px]">{num(g.length)} palabras de la plaza, explicadas sin rodeos.</p>
      </CabeceraPagina>
      <div className="contenedor pb-20">
        <GlosarioLista grupos={grupos} />
      </div>
      <LlamadaFinal lineas={false} />
    </>
  )
}
