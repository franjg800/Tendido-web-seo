import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'
import { CinematicHero } from '@/components/portada/cinematic-hero'
import { PasaporteActivo, Cascada } from '@/components/portada/pasaporte'
import type { FocusRailItem } from '@/components/ui/focus-rail'
import { FocusRailDiferido } from '@/components/ui/diferido'
import { RailEstatico } from '@/components/ui/rail-estatico'
import { HoverSlider, type Diapositiva } from '@/components/ui/animated-slideshow'
import { EnlaceOro } from '@/components/ui/boton-grana'
import { GlassButton } from '@/components/ui/glass-button'
import { Pestanas } from '@/components/pestanas'
import { TablaEscalafon } from '@/components/tabla-escalafon'
import { CabeceraFerias, FilaFeria } from '@/components/fila-feria'
import { FiguraFoto } from '@/components/figura-foto'
import { Telefono } from '@/components/telefono'
import { LlamadaFinal } from '@/components/llamada-final'
import { JsonLd } from '@/components/json-ld'
import { Logo, Flecha } from '@/components/iconos'
import { cifras, feriasDe, repo } from '@/lib/datos'
import { creditoCorto } from '@/lib/creditos'
import { fotoFija, medioCaptura, medioFoto } from '@/lib/medios'
import { listaY, num } from '@/lib/logica'
import { APP_URL, SITE_O_LOCAL, descripcion, url } from '@/lib/seo'

export function generateMetadata(): Metadata {
  const c = cifras()
  const titulo = 'Tendido · App de toros: carteles, resultados y escalafón'
  const desc = descripcion(
    `Calendario de festejos, resultados de cada tarde, escalafón 2026 y fichas de ${num(c.toreros)} toreros y ${num(c.plazas)} plazas. Con pasaporte del aficionado y avisos.`,
  )
  return {
    title: { absolute: titulo },
    description: desc,
    alternates: { canonical: '/' },
    openGraph: { type: 'website', title: titulo, description: desc, url: '/' },
  }
}

const CARRUSEL: Omit<FocusRailItem, 'imageSrc' | 'miniSrc' | 'blur'>[] = [
  { id: 'hoy', meta: 'Portada', title: 'Festejos de la semana', description: 'Los festejos de la semana, día a día, y lo mejor de las últimas tardes.', alt: 'Pantalla Hoy con la semana de la Feria de Abril' },
  { id: 'calendario', meta: 'Calendario', title: 'Carteles con fecha y hora', description: '', alt: 'Calendario con los próximos carteles' },
  { id: 'festejo', meta: 'Resultados', title: 'Cada tarde, al detalle', description: 'Qué cortó cada torero en cada toro, con la ganadería y la reseña de la tarde.', alt: 'Resultado de la 3ª de la Feria de Abril en la Maestranza' },
  { id: 'escalafon', meta: 'Escalafón', title: 'Quién manda en la temporada', description: 'Matadores, novilleros, rejoneadores y ganaderías, por tardes, orejas y salidas a hombros.', alt: 'Escalafón de matadores 2026 con el podio' },
  { id: 'torero', meta: 'Fichas', title: 'Fichas de toreros, ganaderías y plazas', description: 'Fotos, temporada y trayectoria de cada torero, ganadería y plaza.', alt: 'Ficha de Roca Rey con su temporada 2026' },
  { id: 'liga', meta: 'Competiciones', title: 'Competiciones taurinas', description: 'La Liga Nacional de Novilladas con sus cinco circuitos, la Copa Chenel y el Ciclo de Novilladas sin Picadores de Andalucía.', alt: 'Pantalla de la Liga Nacional de Novilladas con el mapa de circuitos' },
  { id: 'mapa', meta: 'Mapa', title: 'Las plazas, en el mapa', description: 'Dónde se torea, plaza a plaza, y qué tardes ha dado cada una.', alt: 'Mapa de plazas de España con sus tardes' },
  { id: 'glosario', meta: 'Glosario', title: '', description: 'Del albero al volapié, explicadas sin rodeos.', alt: 'Glosario taurino de Tendido' },
]

const PLAZAS = [
  { id: 'F1', nombre: 'Sevilla', detalle: 'Real Maestranza · 1ª', pie: 'Real Maestranza de Caballería · Sevilla' },
  { id: 'F2', nombre: 'Madrid', detalle: 'Las Ventas · 1ª', pie: 'Las Ventas · Madrid' },
  { id: 'F3', nombre: 'Pamplona', detalle: 'Plaza de 1ª', pie: 'Plaza de toros de Pamplona' },
  { id: 'F4', nombre: 'Valencia', detalle: 'Plaza de 1ª', pie: 'Plaza de toros de Valencia' },
  { id: 'F5', nombre: 'Zaragoza', detalle: 'La Misericordia · 1ª', pie: 'La Misericordia · Zaragoza' },
  { id: 'F6', nombre: 'El Puerto', detalle: 'Plaza de 2ª', pie: 'Plaza de toros de El Puerto de Santa María' },
]

const PASOS = [
  { n: '01', captura: 'pasaporte', titulo: 'Un sello por plaza.', texto: 'La Maestranza, Las Ventas, La Misericordia… Cada plaza tiene el suyo, y el día que vas se queda en tu pasaporte.', alt: 'Pasaporte de Tendido con sellos de Jaén, Zaragoza y Melilla' },
  { n: '02', captura: 'logro', titulo: 'Distinciones que se ganan en la plaza.', texto: 'Doce distinciones, de tu primera tarde a la Puerta Grande. Se giran con el dedo, en 3D.', alt: 'Distinción Puerta grande conseguida' },
  { n: '03', captura: 'tarjetero', titulo: 'Tus entradas, en el tarjetero.', texto: 'Guarda la entrada de cada tarde, con tendido, fila y asiento, y ponle nota a la corrida.', alt: 'Tarjetero con las entradas de la temporada' },
  { n: '04', captura: 'tarjetas', titulo: 'Para Instagram y WhatsApp.', texto: 'Tu temporada en una tarjeta lista para historias y estados.', alt: 'Tarjeta “Mi temporada” para compartir' },
]

export default function Portada() {
  const c = cifras()
  const r = repo()
  const canales = r.datos.canales

  const carrusel: FocusRailItem[] = CARRUSEL.map((it) => ({
    ...it,
    description: it.id === 'calendario' ? `${num(c.festejos2026)} festejos en 2026, cada uno con su cartel: plaza, hora, terna y ganadería.` : it.description,
    title: it.id === 'glosario' ? `Glosario taurino: ${num(c.terminos)} palabras` : it.title,
    imageSrc: `/capturas/${it.id}.png`,
    miniSrc: `/capturas/mini/${it.id}.webp`,
    blur: medioCaptura(it.id).blur,
  }))

  const plazas: Diapositiva[] = PLAZAS.map((p) => {
    const f = fotoFija(p.id)
    const m = medioFoto(f.archivo)
    const cr = creditoCorto(f.archivo)
    return { ...p, src: `/fotos/${f.archivo}`, ancho: m.w, alto: m.h, blur: m.blur, alt: f.alt, ...cr }
  })

  const esc = {
    matador: r.escalafon(2026, 'matador').slice(0, 8),
    novillero: r.escalafon(2026, 'novillero').slice(0, 8),
    rejoneador: r.escalafon(2026, 'rejoneador').slice(0, 8),
  }

  const ferias26 = feriasDe(2026)
  const top = [...ferias26].sort((a, b) => b.festejos.length - a.festejos.length).slice(0, 8)
  const f8 = fotoFija('F8')
  const f7 = fotoFija('F7')

  const abiertos = canales.filter((x) => /abierto/i.test(x.tipo)).map((x) => x.nombre)
  const pago = canales.filter((x) => /pago/i.test(x.tipo)).map((x) => x.nombre)

  const FAQ: { p: string; r: ReactNode; texto: string }[] = [
    {
      p: '¿Qué es Tendido?',
      texto:
        'Una app de toros: calendario de festejos con sus carteles, resultados de cada tarde, escalafón de matadores, novilleros y rejoneadores, y fichas de toreros, ganaderías y plazas. Además, tu pasaporte de aficionado y avisos de lo que sigues.',
      r: (
        <>
          Una app de toros: calendario de festejos con sus carteles, resultados de cada tarde,{' '}
          <Link href="/escalafon" className="enlace-texto">
            escalafón de matadores, novilleros y rejoneadores
          </Link>
          , y fichas de toreros, ganaderías y plazas. Además, tu pasaporte de aficionado y avisos de lo que sigues. Y un{' '}
          <Link href="/glosario" className="enlace-texto">
            glosario taurino
          </Link>{' '}
          con {num(c.terminos)} palabras de la plaza.
        </>
      ),
    },
    {
      p: '¿Qué temporadas y países tiene?',
      texto: `Las temporadas 2025 y 2026: ${num(c.festejos)} festejos en plazas de España, Francia, Portugal y América (México, Perú, Ecuador, Colombia y Venezuela).`,
      r: `Las temporadas 2025 y 2026: ${num(c.festejos)} festejos en plazas de España, Francia, Portugal y América (México, Perú, Ecuador, Colombia y Venezuela).`,
    },
    {
      p: '¿Hace falta cuenta?',
      texto: 'No para consultar carteles, resultados o el escalafón. La cuenta, con Google o con tu correo, sirve para guardar lo que sigues, tu pasaporte y tus avisos.',
      r: 'No para consultar carteles, resultados o el escalafón. La cuenta, con Google o con tu correo, sirve para guardar lo que sigues, tu pasaporte y tus avisos.',
    },
    {
      p: '¿Qué es el pasaporte del aficionado?',
      texto:
        'Tu registro de las tardes a las que vas. Marcas «Yo estuve» en el festejo y ganas el sello de esa plaza, distinciones como la Puerta Grande y un tarjetero con tus entradas. Lo puedes compartir en una tarjeta para redes.',
      r: 'Tu registro de las tardes a las que vas. Marcas «Yo estuve» en el festejo y ganas el sello de esa plaza, distinciones como la Puerta Grande y un tarjetero con tus entradas. Lo puedes compartir en una tarjeta para redes.',
    },
    {
      p: '¿Qué avisos puedo recibir?',
      texto:
        'Cuando tu torero torea ese día, el resultado de tus toreros y ganaderías al terminar la tarde, carteles nuevos, corridas cerca de ti y novedades de las ferias que sigues. Cada tipo se activa por separado.',
      r: 'Cuando tu torero torea ese día, el resultado de tus toreros y ganaderías al terminar la tarde, carteles nuevos, corridas cerca de ti y novedades de las ferias que sigues. Cada tipo se activa por separado.',
    },
    {
      p: '¿Dónde puedo ver los toros por la tele?',
      texto: `En abierto, en las autonómicas: ${listaY(abiertos)}. De pago, en ${listaY(pago)}. En Tendido tienes qué retransmite cada una.`,
      r: `En abierto, en las autonómicas: ${listaY(abiertos)}. De pago, en ${listaY(pago)}. En Tendido tienes qué retransmite cada una.`,
    },
    {
      p: '¿Está en Google Play o en la App Store?',
      texto: 'Todavía no. Ahora mismo Tendido se usa desde el navegador, en el móvil o en el ordenador, y se puede instalar en la pantalla de inicio.',
      r: (
        <>
          Todavía no. Ahora mismo Tendido se usa desde el navegador, en el móvil o en el ordenador, y se puede instalar en la pantalla de inicio.{' '}
          <a href={APP_URL} rel="noopener" className="enlace-texto">
            Abrir Tendido
          </a>
        </>
      ),
    },
  ]

  const grafo = [
    { '@type': 'Organization', '@id': `${SITE_O_LOCAL}/#garzadigital`, name: 'GarzaDigital', url: 'https://garzadigital.es' },
    { '@type': 'WebSite', '@id': `${SITE_O_LOCAL}/#web`, url: SITE_O_LOCAL, name: 'Tendido', inLanguage: 'es-ES', publisher: { '@id': `${SITE_O_LOCAL}/#garzadigital` } },
    {
      '@type': ['MobileApplication', 'WebApplication'],
      '@id': `${SITE_O_LOCAL}/#app`,
      name: 'Tendido',
      description:
        'App de toros: calendario de festejos, resultados de cada tarde, escalafón taurino, fichas de toreros, ganaderías y plazas, y pasaporte del aficionado.',
      applicationCategory: 'SportsApplication',
      operatingSystem: 'Android, Web',
      url: APP_URL,
      inLanguage: 'es-ES',
      author: { '@id': `${SITE_O_LOCAL}/#garzadigital` },
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
      screenshot: [url('/capturas/hoy.png'), url('/capturas/festejo.png'), url('/capturas/pasaporte.png')],
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQ.map((q) => ({ '@type': 'Question', name: q.p, acceptedAnswer: { '@type': 'Answer', text: q.texto } })),
    },
  ]

  return (
    <>
      <JsonLd grafo={grafo} />
      <CinematicHero cifras={c} />

      {/* 2 · Así es Tendido */}
      <section className="rail seccion" aria-labelledby="rail-titulo">
        <div className="contenedor relative z-[1]">
          <p className="eyebrow">Así es Tendido</p>
          <h2 id="rail-titulo" className="t-h2 mt-3.5 max-w-[16ch]">
            La app completa, por dentro.
          </h2>
          <p className="lead mt-4">
            Son capturas de la app, con datos reales de la temporada 2026. <span className="lg:hidden">Desliza para pasar.</span>
            <span className="hidden lg:inline">Arrastra o usa las flechas.</span>
          </p>
        </div>
        <FocusRailDiferido items={carrusel} initialIndex={2} href={APP_URL}>
          <RailEstatico items={carrusel} initialIndex={2} href={APP_URL} />
        </FocusRailDiferido>
      </section>

      {/* 3 · Las plazas */}
      <section className="plazas" aria-labelledby="plazas-titulo">
        <div className="plazas-cabeza contenedor">
          <p className="eyebrow">Las plazas</p>
          <h2 id="plazas-titulo" className="t-h2 mt-3.5 max-w-[11ch]">
            {num(c.plazas)} plazas, de Sevilla a Lima.
          </h2>
          <p className="lead mt-4 max-w-[34ch]">Cada una con su ficha: fotos, categoría, las tardes de la temporada y su sello para tu pasaporte.</p>
        </div>
        <HoverSlider items={plazas} />
        <div className="plazas-pie-enlace">
          <EnlaceOro href={APP_URL}>Ver las {num(c.plazas)} plazas en el mapa</EnlaceOro>
        </div>
      </section>

      {/* 4 · La temporada en números */}
      <section className="seccion border-t border-linea" aria-labelledby="numeros-titulo">
        <div className="contenedor">
          <div className="lg:grid lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="lg:col-span-5">
              <p className="eyebrow">La temporada en números</p>
              <h2 id="numeros-titulo" className="t-h2 mt-3.5 max-w-[12ch]">
                Todo lo que pasó, contado.
              </h2>
            </div>
            <p className="lead mt-4 lg:col-span-7 lg:mt-0">
              Cada festejo de 2025 y 2026 en España, Francia, Portugal y América: quién toreó, con qué ganadería y qué cortó cada uno.
            </p>
          </div>
          <div className="mt-10 lg:mt-16 lg:grid lg:grid-cols-12 lg:gap-8">
            <ul className="cifras-lista lg:col-span-5">
              <li>
                <span className="t-cifra num">{num(c.festejos)}</span>
                <span>festejos</span>
              </li>
              <li>
                <span className="t-cifra num">{num(c.toreros)}</span>
                <span>toreros</span>
              </li>
              <li>
                <span className="t-cifra num">{num(c.ganaderias)}</span>
                <span>ganaderías</span>
              </li>
              <li>
                <span className="t-cifra num">{num(c.plazas)}</span>
                <span>plazas</span>
              </li>
            </ul>
            <div className="mt-14 lg:col-span-7 lg:mt-0">
              <p className="eyebrow">Escalafón 2026 · Europa</p>
              <Pestanas id="esc-portada" etiquetas={['Matadores', 'Novilleros', 'Rejoneadores']} className="mt-4">
                {[
                  <TablaEscalafon key="m" lineas={esc.matador} filasMovil={5} caption="Escalafón de matadores 2026 en plazas de Europa" />,
                  <TablaEscalafon key="n" lineas={esc.novillero} filasMovil={5} caption="Escalafón de novilleros 2026 en plazas de Europa" />,
                  <TablaEscalafon key="r" lineas={esc.rejoneador} filasMovil={5} caption="Escalafón de rejoneadores 2026 en plazas de Europa" />,
                ]}
              </Pestanas>
              <EnlaceOro href="/escalafon" className="mt-4">
                Ver el escalafón completo
              </EnlaceOro>
            </div>
          </div>
        </div>
      </section>

      {/* 5 · El pasaporte del aficionado */}
      <section className="seccion border-t border-linea" aria-labelledby="pasaporte-titulo">
        <PasaporteActivo>
          <div className="contenedor lg:grid lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <div className="pasaporte-izq">
                <p className="eyebrow">El pasaporte del aficionado</p>
                <h2 id="pasaporte-titulo" className="t-h2 mt-3.5 max-w-[12ch]">
                  Las tardes que viviste, selladas.
                </h2>
                <p className="lead mt-4">Marca «Yo estuve» en cada corrida a la que vas y tu pasaporte se llena de sellos: uno por plaza, con su fecha.</p>

                <div className="relative mx-auto my-6 flex h-[540px] max-w-[340px] items-center justify-center lg:hidden" style={{ perspective: 1000 }}>
                  <Telefono captura="pasaporte" alt={PASOS[0].alt} style={{ transform: 'scale(.86) rotate(-4deg)' }} />
                  <div className="absolute right-0 top-[52%] h-[120px] w-[120px]" style={{ perspective: 600 }}>
                    <Image
                      src="/app/medalla-puerta-grande.webp"
                      alt="Medalla de la distinción Puerta grande"
                      width={120}
                      height={120}
                      sizes="120px"
                      quality={80}
                      className="medalla-gira drop-shadow-[0_20px_30px_rgba(0,0,0,.8)]"
                    />
                  </div>
                </div>

                <ol className="pasos mt-8">
                  {PASOS.map((p, i) => (
                    <li key={p.n} className="paso" data-activo={i === 0}>
                      <span className="paso-num">{p.n}</span>
                      <div>
                        <h3>{p.titulo}</h3>
                        <div className="paso-desc">
                          <div>
                            <p>{p.texto}</p>
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
                <GlassButton href={APP_URL} rel="noopener" size="lg" className="mt-8">
                  Empezar mi pasaporte <Flecha />
                </GlassButton>
                <p className="mt-3 text-[13px] text-medio">Entra con Google o con tu correo.</p>
              </div>
            </div>
            <div className="hidden lg:col-span-7 lg:block">
              <div className="flex flex-col items-center gap-[28vh] py-[10vh]" style={{ perspective: 1200 }}>
                {PASOS.map((p, i) => (
                  <div key={p.n} data-paso-telefono={i} className="flex h-[522px] items-center justify-center">
                    <Telefono captura={p.captura} alt={p.alt} style={{ transform: 'scale(.9)' }} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </PasaporteActivo>
      </section>

      {/* 6 · Ferias de 2026 */}
      <section className="seccion border-t border-linea" aria-labelledby="ferias-titulo">
        <div className="contenedor">
          <div className="flex flex-col gap-8 lg:flex-row-reverse lg:items-start lg:justify-between">
            <FiguraFoto
              archivo={f8.archivo}
              alt={f8.alt}
              texto="Gómez del Pilar, a portagayola en Las Ventas"
              sizes="(min-width: 1024px) 560px, calc(100vw - 40px)"
              marco="aspect-[16/10] lg:w-[560px]"
              className="lg:w-[560px]"
            />
            <div>
              <p className="eyebrow">Ferias de 2026</p>
              <h2 id="ferias-titulo" className="t-h2 mt-3.5 max-w-[12ch]">
                Cada feria, con sus triunfadores.
              </h2>
              <p className="lead mt-4">Los resultados de todas las tardes, de Valencia a Lima.</p>
            </div>
          </div>
          <div className="mt-10 lg:mt-14">
            <CabeceraFerias />
            <div>
              {top.map((fe) => (
                <FilaFeria key={fe.slug} fe={fe} titulo="h3" />
              ))}
            </div>
          </div>
          <EnlaceOro href="/ferias" className="mt-6">
            Ver las {num(ferias26.length)} ferias de 2026
          </EnlaceOro>
        </div>
      </section>

      {/* 7 · Avisos y tele */}
      <section className="seccion border-t border-linea" aria-labelledby="avisos-titulo">
        <div className="contenedor">
          <div className="lg:grid lg:grid-cols-12 lg:items-center lg:gap-8">
            {/* En móvil la figura se «desenvuelve» (contents) para que el pie con el crédito quede debajo de los avisos y no tapado. */}
            <div className="relative flex flex-col lg:col-span-7 lg:block">
              <FiguraFoto
                archivo={f7.archivo}
                alt={f7.alt}
                texto="Alejandro Talavante en la plaza de Los Califas, Córdoba"
                sizes="(min-width: 1024px) 720px, calc(100vw - 40px)"
                marco="aspect-[4/3]"
                className="max-lg:contents max-lg:[&_figcaption]:order-last"
              />
              <Cascada className="relative z-10 -mt-[150px] flex flex-col items-center gap-3 max-lg:mb-2 lg:absolute lg:right-6 lg:top-10 lg:mt-0 lg:items-end">
                {[
                  ['Tu torero torea hoy', 'Alejandro Talavante torea hoy en Ciudad Lerdo. A las 18:30.'],
                  ['Resultado', 'Alejandro Talavante corta 2 orejas en Ciudad Lerdo. Oreja y oreja.'],
                  ['Cartel nuevo', 'Se anuncia un cartel con Roca Rey en la Maestranza.'],
                ].map(([t, x], i) => (
                  <div key={t} className="aviso cristal" style={{ '--i': i } as CSSProperties}>
                    <div className="aviso-cab">
                      <Logo />
                      Tendido · ahora
                    </div>
                    <b>{t}</b>
                    <p>{x}</p>
                  </div>
                ))}
                <p className="text-xs text-medio [text-shadow:0_1px_3px_#000]" style={{ marginLeft: 80 }}>
                  Avisos de ejemplo
                </p>
              </Cascada>
            </div>
            <div className="mt-10 lg:col-span-5 lg:mt-0 lg:pl-16">
              <p className="eyebrow">Avisos</p>
              <h2 id="avisos-titulo" className="t-h2 mt-3.5 max-w-[12ch]">
                Que no se te pase ninguna tarde.
              </h2>
              <p className="lead mt-4">
                Tú eliges qué avisos quieres: cuando tu torero torea, el resultado al terminar, los carteles nuevos, las corridas cerca de ti y las ferias que
                sigues. Al tocar el aviso, Tendido se abre justo en esa pantalla.
              </p>
            </div>
          </div>
          <div className="mt-14 border-t border-linea pt-10 lg:mt-20">
            <p className="eyebrow">Y si no puedes ir</p>
            <h3 className="t-h3 mt-3">Dónde verla en la tele</h3>
            <p className="mt-3 max-w-[60ch] text-medio">
              Las grandes ferias se retransmiten en abierto por las televisiones autonómicas y, casi todas, en las plataformas de pago especializadas.
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-2 gap-y-1 lg:gap-x-8 lg:gap-y-6">
              {canales.map((x, i) => (
                <li key={x.nombre} className="flex items-baseline">
                  <a href={x.url} target="_blank" rel="noopener" className="inline-flex min-h-11 flex-col justify-center hover:text-oro">
                    <span className="font-serif text-[22px] leading-tight font-bold lg:text-2xl">{x.nombre}</span>
                    <span className="hidden text-xs text-tenue lg:block">
                      {x.tipo} · {x.ambito}
                    </span>
                  </a>
                  {i < canales.length - 1 && (
                    <span className="ml-2 font-serif text-[22px] text-tenue lg:hidden" aria-hidden="true">
                      ·
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 8 · Preguntas */}
      <section id="preguntas" className="seccion border-t border-linea" aria-labelledby="preguntas-titulo">
        <div className="contenedor">
          <div className="faq max-w-[760px]">
            <p className="eyebrow">Preguntas</p>
            <h2 id="preguntas-titulo" className="t-h2 mt-3.5">
              Lo que suele preguntarse.
            </h2>
            <div className="mt-8 border-t border-linea">
              {FAQ.map((q) => (
                <details key={q.p}>
                  <summary>
                    <h3>{q.p}</h3>
                    <span className="mas" aria-hidden="true" />
                  </summary>
                  <p className="respuesta">{q.r}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <LlamadaFinal />
    </>
  )
}
