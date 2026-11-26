import Link from 'next/link'
import { Logo } from './iconos'
import { APP_URL } from '@/lib/seo'
import { fechaLarga } from '@/lib/logica'
import { cifras } from '@/lib/datos'
import { BotonAjustesCookies } from '@/components/cookies/boton-ajustes'

export function Pie() {
  const { generado } = cifras()
  return (
    <footer className="pie">
      <div className="contenedor grid gap-8 lg:grid-cols-3 lg:gap-12">
        <div>
          <Link href="/" className="logo">
            <Logo />
            Tendido
          </Link>
          <p className="mt-3">La app de toros de GarzaDigital.</p>
        </div>
        <nav aria-label="Pie" className="flex flex-wrap gap-x-5 gap-y-0 lg:flex-col lg:gap-0">
          <Link href="/escalafon">Escalafón 2026</Link>
          <Link href="/escalafon/2025">Escalafón 2025</Link>
          <Link href="/ferias">Ferias</Link>
          <Link href="/glosario">Glosario</Link>
          <Link href="/#preguntas">Preguntas</Link>
          <Link href="/creditos">Créditos de las fotos</Link>
          <Link href="/privacidad">Privacidad</Link>
          <Link href="/cookies">Cookies</Link>
          <BotonAjustesCookies />
          <a href={APP_URL} rel="noopener">
            Abrir Tendido
          </a>
        </nav>
        <div className="space-y-3">
          <p>
            Fotos de plazas y toreros: Wikimedia Commons, con licencias libres (ver{' '}
            <Link href="/creditos" className="enlace-texto">
              créditos
            </Link>
            ).
          </p>
          <p>Capturas: app Tendido. Datos actualizados el {fechaLarga(generado)}.</p>
          <p>
            © 2026 GarzaDigital ·{' '}
            <a href="https://garzadigital.es" rel="noopener" target="_blank" className="enlace-texto">
              garzadigital.es
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
