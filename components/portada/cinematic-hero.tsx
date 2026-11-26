import Image from 'next/image'
import { AbrirTendido } from '@/components/ui/boton-grana'
import { GlassButton } from '@/components/ui/glass-button'
import { Coreografia } from './coreografia'
import { fotoFija, medioCaptura, medioFoto } from '@/lib/medios'
import { num } from '@/lib/logica'

type Cifras = { festejos: number; toreros: number; ganaderias: number; plazas: number }

function Ctas() {
  return (
    <>
      <AbrirTendido size="lg" />
      <GlassButton href="/escalafon" size="lg">
        Ver el escalafón 2026
      </GlassButton>
    </>
  )
}

/**
 * Portada cinemática: CinematicHero (APPMOVIL) adaptado (§3.4 y §4).
 * El HTML del servidor es el paso 1 con la tarjeta asomando; la coreografía la añade
 * <Coreografia/> en el cliente, con GSAP cargado en diferido.
 */
export function CinematicHero({ cifras }: { cifras: Cifras }) {
  const f1 = fotoFija('F1')
  const m1 = medioFoto(f1.archivo)
  const hoy = medioCaptura('hoy')
  const festejo = medioCaptura('festejo')
  return (
    <section id="portada" className="portada" aria-labelledby="portada-h1">
      <div className="portada-escena">
        <div className="grano" aria-hidden="true" />
        <div className="tendidos portada-tendidos" aria-hidden="true" />

        <div className="portada-intro">
          <p className="eyebrow">App de toros · Temporadas 2025 y 2026</p>
          <h1 id="portada-h1" className="portada-h1">
            <span className="l1 entra-1">Toda la temporada,</span> <span className="l2 entra-2">toro a toro.</span>
          </h1>
          <p className="portada-sub entra-3">Carteles, resultados, escalafón y tu pasaporte de aficionado, en el móvil.</p>
          <div className="portada-ctas entra-3">
            <Ctas />
          </div>
        </div>
        <p className="pista" aria-hidden="true">
          Baja y ábrela
        </p>

        <div className="llamada-portada" inert>
          <p className="t-llamada">Tu próxima tarde ya tiene cartel.</p>
          <p className="lead mx-auto mt-5 max-w-[46ch] text-center">Ábrela en el navegador: funciona en el móvil y en el ordenador.</p>
          <div className="portada-ctas">
            <Ctas />
          </div>
        </div>

        <div className="tarjeta-pos">
          <div className="tarjeta-entra entra-4">
            <div className="tarjeta">
              <div className="tarjeta-foto" aria-hidden="true">
                <Image
                  src={`/fotos/${f1.archivo}`}
                  alt=""
                  fill
                  sizes="100vw"
                  quality={50}
                  loading="lazy"
                  placeholder="blur"
                  blurDataURL={m1.blur}
                />
              </div>
              <div className="tarjeta-brillo" aria-hidden="true" />
              <div className="tarjeta-sombra" aria-hidden="true" />
              <div className="tarjeta-filete" aria-hidden="true" />

              <div className="tarjeta-rejilla">
                <div className="marca" aria-hidden="true">
                  <span className="marca-nombre">Tendido</span>
                  <span className="marca-sub">APP DE TOROS</span>
                </div>

                <div className="zona-movil">
                  <div className="movil-giro">
                    <div className="movil-escala">
                      <div className="movil">
                        <i className="boton-hw izq" style={{ top: 120, height: 25 }} />
                        <i className="boton-hw izq" style={{ top: 160, height: 45 }} />
                        <i className="boton-hw izq" style={{ top: 220, height: 45 }} />
                        <i className="boton-hw der" style={{ top: 170, height: 70 }} />
                        <div className="pantalla">
                          <div className="isla" />
                          <Image
                            src="/capturas/hoy.png"
                            alt="Pantalla Hoy de Tendido: la semana del 20 al 26 de abril de 2026, con el resultado de la Feria de Abril en Sevilla"
                            fill
                            sizes="280px"
                            quality={80}
                            loading="eager"
                            placeholder="blur"
                            blurDataURL={hoy.blur}
                          />
                          <div className="pantalla-2 absolute inset-0">
                            <Image
                              src="/capturas/festejo.png"
                              alt="Resultado de la 3ª tarde de la Feria de Abril en la Real Maestranza"
                              fill
                              sizes="280px"
                              quality={80}
                              loading="lazy"
                              placeholder="blur"
                              blurDataURL={festejo.blur}
                            />
                          </div>
                          <div className="reflejo" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="insignia insignia-1 cristal" aria-hidden="true">
                    <span className="valor">2</span>
                    <span>
                      <b>Borja Jiménez · 2 orejas</b>
                      <small>Sevilla, Feria de Abril</small>
                    </span>
                  </div>
                  <div className="insignia insignia-2 cristal" aria-hidden="true">
                    <span className="valor">
                      <Image src="/app/medalla-puerta-grande.webp" alt="" width={40} height={40} sizes="40px" quality={80} />
                    </span>
                    <span>
                      <b>Distinción: Puerta grande</b>
                      <small>En tu pasaporte · +200 puntos</small>
                    </span>
                  </div>
                </div>

                <div className="tarjeta-texto">
                  <h2>El cartel, el resultado y tu pasaporte.</h2>
                  <p>
                    Calendario de festejos, resultados toro a toro y fichas de {num(cifras.toreros)} toreros, {num(cifras.ganaderias)}{' '}
                    ganaderías y {num(cifras.plazas)} plazas de España, Francia, Portugal y América.
                  </p>
                  <div className="mini">
                    <div>
                      {num(cifras.festejos)}
                      <span>festejos</span>
                    </div>
                    <div>
                      {num(cifras.toreros)}
                      <span>toreros</span>
                    </div>
                    <div>
                      {num(cifras.plazas)}
                      <span>plazas</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Coreografia />
    </section>
  )
}
