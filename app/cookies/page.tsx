import type { Metadata } from 'next'
import Link from 'next/link'
import { PaginaLegal } from '@/components/pagina-legal'
import { BotonAjustesCookies } from '@/components/cookies/boton-ajustes'
import { RESPONSABLE } from '@/lib/legal'

export const metadata: Metadata = {
  title: 'Política de cookies',
  description: 'Qué cookies y almacenamiento local usa Tendido, para qué sirven y cómo aceptarlas, rechazarlas o cambiarlas.',
  alternates: { canonical: '/cookies' },
}

const FILAS: { nombre: string; tipo: string; para: string; dura: string; quien: string }[] = [
  { nombre: 'Sesión de Tendido (almacenamiento local)', tipo: 'Necesaria', para: 'Mantener tu sesión iniciada y guardar tus preferencias y tus datos de la app.', dura: 'Hasta que cierras sesión o borras los datos del navegador', quien: 'Tendido y Supabase' },
  { nombre: 'tendido-cookies', tipo: 'Necesaria', para: 'Recordar qué has elegido en este aviso.', dura: '12 meses', quien: 'Tendido' },
  { nombre: 'Service worker y caché', tipo: 'Necesaria', para: 'Permitir instalar Tendido y que cargue rápido.', dura: 'Hasta que se actualiza o se borra', quien: 'Tendido' },
  { nombre: '_ga y _ga_*', tipo: 'Medición', para: 'Google Analytics: contar visitas y ver qué páginas se usan, de forma agregada.', dura: 'Hasta 2 años', quien: 'Google' },
  { nombre: 'Vercel Analytics', tipo: 'Medición', para: 'Medir visitas y rendimiento de la web.', dura: 'Sin cookies de seguimiento propias', quien: 'Vercel' },
  { nombre: 'Anuncios y vídeos incrustados', tipo: 'Terceros', para: 'Mostrar publicidad o vídeos de otras plataformas. Aún no hay ninguno activo; se detallarán aquí antes de activarlos.', dura: 'Según el proveedor', quien: 'Los proveedores que se indiquen' },
]

export default function Page() {
  return (
    <PaginaLegal
      titulo="Política de cookies"
      ruta="/cookies"
      intro="Qué guardamos en tu dispositivo, para qué, y cómo cambiar tu elección en cualquier momento."
    >
      <h2>¿Qué son las cookies?</h2>
      <p>
        Son pequeños archivos que una web guarda en tu navegador. Esta política incluye también tecnologías parecidas, como el almacenamiento local del
        navegador y los service workers, que Tendido usa para funcionar.
      </p>

      <h2>Qué usamos y para qué</h2>
      <p>
        Las <b>necesarias</b> no necesitan tu permiso porque sin ellas Tendido no funciona o no puede darte lo que pides (por ejemplo, mantener tu sesión). Las de{' '}
        <b>medición</b> y las de <b>terceros</b> solo se activan si las aceptas.
      </p>
      <div className="overflow-x-auto" role="region" aria-label="Tabla de cookies (se desplaza en horizontal)" tabIndex={0}>
        <table className="tabla min-w-[760px] text-[14px]">
          <caption className="sr-only">Cookies y almacenamiento local de Tendido</caption>
          <thead>
            <tr>
              {['Nombre', 'Tipo', 'Para qué', 'Cuánto dura', 'Quién'].map((t) => (
                <th key={t} scope="col" className="izq">
                  {t}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {FILAS.map((f) => (
              <tr key={f.nombre}>
                <td className="izq">{f.nombre}</td>
                <td className="izq whitespace-nowrap">{f.tipo}</td>
                <td className="izq">{f.para}</td>
                <td className="izq">{f.dura}</td>
                <td className="izq">{f.quien}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Cómo aceptarlas, rechazarlas o cambiarlas</h2>
      <p>
        Al entrar por primera vez verás un aviso con los botones <b>Rechazar</b>, <b>Ajustes</b> y <b>Aceptar</b>. Rechazar es tan fácil como aceptar, y la web
        funciona igual. Puedes cambiar tu elección cuando quieras:
      </p>
      <p>
        <BotonAjustesCookies className="boton glass-button h-11 px-5" />
      </p>
      <p>
        Tu elección se guarda 12 meses; pasado ese tiempo te la volveremos a pedir. También puedes borrar o bloquear cookies desde los ajustes de tu navegador
        (Chrome, Firefox, Safari, Brave o Edge). Si borras los datos del navegador, se cerrará tu sesión.
      </p>

      <h2>Terceros que pueden usar cookies</h2>
      <ul>
        <li>
          <b>Google</b> (Google Ireland Ltd. y Google LLC): Google Analytics y, si lo usas, el inicio de sesión con Google. Política:{' '}
          <a href="https://policies.google.com/technologies/cookies?hl=es" target="_blank" rel="noopener" className="enlace-texto">
            policies.google.com
          </a>
          .
        </li>
        <li>
          <b>Vercel Inc.</b>: alojamiento de la web y, si se activa, Vercel Analytics.
        </li>
        <li>
          <b>Supabase</b>: cuentas y datos de la app (almacena tu sesión en el navegador).
        </li>
      </ul>
      <p>Algunos de estos servicios están en Estados Unidos. Los detalles de los datos personales y las garantías están en la{' '}
        <Link href="/privacidad" className="enlace-texto">política de privacidad</Link>.
      </p>

      <h2>Contacto</h2>
      <p>
        Responsable: {RESPONSABLE.nombre}. Para cualquier duda sobre cookies, escribe a {RESPONSABLE.correo}. Si crees que no tratamos bien tus datos, puedes
        reclamar ante la{' '}
        <a href="https://www.aepd.es" target="_blank" rel="noopener" className="enlace-texto">
          Agencia Española de Protección de Datos
        </a>
        .
      </p>
    </PaginaLegal>
  )
}
