import { AbrirTendido } from './ui/boton-grana'
import { InsigniaTienda } from './ui/shiny-badge'
import { LineasFlotantes } from './ui/diferido'

/** Sección 9 · Llamada final (FLOATING PATHS + SHINY BORDERS). */
export function LlamadaFinal({ lineas = true }: { lineas?: boolean }) {
  return (
    <section id="llamada-final" className="final seccion" aria-labelledby="final-titulo">
      {lineas && (
        <div className="final-lineas" aria-hidden="true">
          <LineasFlotantes />
        </div>
      )}
      <div className="grano" aria-hidden="true" />
      <div className="contenedor relative z-10 flex flex-col items-center">
        <h2 id="final-titulo" className="t-final max-w-[12ch] lg:max-w-none">
          Nos vemos en el tendido.
        </h2>
        <p className="lead mx-auto mt-5 max-w-[30ch]">Abre Tendido y apúntate a tu próxima tarde.</p>
        <AbrirTendido size="lg" className="mt-8" />
        <div className="mt-8 flex flex-wrap justify-center gap-3 sm:gap-4">
          <InsigniaTienda tienda="App Store" />
          <InsigniaTienda tienda="Google Play" />
        </div>
        <p className="mt-4 text-[13px] text-tenue">Próximamente en las tiendas.</p>
      </div>
    </section>
  )
}
