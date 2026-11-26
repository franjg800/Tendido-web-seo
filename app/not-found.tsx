import type { Metadata } from 'next'
import { AbrirTendido } from '@/components/ui/boton-grana'
import { GlassButton } from '@/components/ui/glass-button'

export const metadata: Metadata = {
  title: 'Página no encontrada',
  robots: { index: false, follow: true },
}

/** 404: «Esta tarde se ha suspendido.» con el pañuelo grana. */
export default function NoEncontrada() {
  return (
    <section className="relative flex min-h-[86svh] items-center justify-center overflow-hidden px-[var(--gutter)] pt-24 pb-16 text-center">
      <div className="tendidos" aria-hidden="true" />
      <div className="relative z-10 flex max-w-[720px] flex-col items-center">
        <svg viewBox="0 0 120 90" className="h-20 w-28" aria-hidden="true">
          <path d="M18 14 C40 6 78 22 102 12 L96 70 C72 80 40 66 22 76 Z" fill="#C42B30" />
          <path d="M18 14 L22 76" stroke="#7E171C" strokeWidth="3" strokeLinecap="round" />
          <path d="M30 26 C52 22 70 32 90 26" stroke="rgba(246,240,228,.25)" strokeWidth="2" fill="none" />
        </svg>
        <h1 className="t-h1 mt-8">Esta tarde se ha suspendido.</h1>
        <p className="lead mx-auto mt-5 text-center">La página que buscas no existe o ha cambiado de sitio.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <GlassButton href="/" size="lg">
            Ir a la portada
          </GlassButton>
          <AbrirTendido size="lg" />
        </div>
      </div>
    </section>
  )
}
