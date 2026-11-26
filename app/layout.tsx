import type { Metadata, Viewport } from 'next'
import './globals.css'
import { bodoni, schibsted } from './fuentes'
import { Cabecera } from '@/components/cabecera'
import { Dock } from '@/components/dock'
import { Pie } from '@/components/pie'
import { AvisoCookies } from '@/components/cookies/aviso-cookies'
import { Medicion } from '@/components/cookies/medicion'
import { INDEXABLE, SITE_O_LOCAL } from '@/lib/seo'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_O_LOCAL),
  title: { default: 'Tendido · App de toros: carteles, resultados y escalafón', template: '%s · Tendido' },
  applicationName: 'Tendido',
  robots: INDEXABLE ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: { locale: 'es_ES', siteName: 'Tendido', type: 'website' },
  twitter: { card: 'summary_large_image' },
  formatDetection: { telephone: false },
}

export const viewport: Viewport = {
  themeColor: '#12100E',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

// Marca que hay JS (activa la portada animada y el carrusel 3D) y los móviles de gama baja (§7.1.5).
const SCRIPT_INICIO = `(function(){var d=document.documentElement;d.classList.add('js');try{var n=navigator,c=n.connection;if((n.hardwareConcurrency&&n.hardwareConcurrency<=4)||(c&&c.saveData))d.classList.add('gama-baja')}catch(e){}})()`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${bodoni.variable} ${schibsted.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_INICIO }} />
      </head>
      <body>
        <a href="#contenido" className="saltar">
          Saltar al contenido
        </a>
        <Cabecera />
        <main id="contenido">{children}</main>
        <Pie />
        <Dock />
        <AvisoCookies />
        <Medicion />
      </body>
    </html>
  )
}
