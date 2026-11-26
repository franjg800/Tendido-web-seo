import type { Metadata } from 'next'
import Link from 'next/link'
import { PaginaLegal } from '@/components/pagina-legal'
import { RESPONSABLE } from '@/lib/legal'

export const metadata: Metadata = {
  title: 'Política de privacidad',
  description: 'Qué datos personales trata Tendido, para qué, con quién se comparten y cómo ejercer tus derechos.',
  alternates: { canonical: '/privacidad' },
}

export default function Page() {
  return (
    <PaginaLegal
      titulo="Política de privacidad"
      ruta="/privacidad"
      intro="Qué datos guardamos cuando usas Tendido, para qué, con quién los compartimos y cómo puedes pedirnos que los cambiemos o los borremos."
    >
      <h2>Quién es el responsable</h2>
      <p>
        <b>{RESPONSABLE.nombre}</b>. Contacto para todo lo relacionado con tus datos: <b>{RESPONSABLE.correo}</b>.
      </p>

      <h2>Qué datos tratamos y para qué</h2>
      <h3>Si solo consultas la web o la app sin cuenta</h3>
      <p>
        Puedes ver carteles, resultados y el escalafón sin darnos ningún dato. Tendido no guarda nada tuyo en nuestros servidores hasta que inicias sesión.
        Tu navegador sí puede guardar preferencias en tu dispositivo (ver la{' '}
        <Link href="/cookies" className="enlace-texto">
          política de cookies
        </Link>
        ).
      </p>
      <h3>Si creas una cuenta</h3>
      <ul>
        <li>
          <b>Datos de cuenta</b>: correo electrónico, contraseña (guardada cifrada, nunca la vemos), nombre de usuario y nombre que muestras. Los usamos para
          crear tu cuenta y dejarte entrar. Base legal: ejecución del servicio que pides.
        </li>
        <li>
          <b>Inicio de sesión con Google</b>: si eliges esta opción, Google nos envía tu correo y tu nombre. No recibimos tu contraseña de Google.
        </li>
        <li>
          <b>Tus datos de uso</b>: toreros, plazas y ferias que sigues, tu pasaporte (las tardes a las que dices que has ido), distinciones, entradas del
          tarjetero, valoraciones y votos, y tus ajustes de avisos. Los usamos para guardarlos y mostrártelos en todos tus dispositivos. Base legal: ejecución
          del servicio.
        </li>
        <li>
          <b>Seguridad</b>: datos técnicos como la dirección IP y el momento de acceso, para proteger las cuentas y detectar abusos. Base legal: interés
          legítimo en mantener el servicio seguro.
        </li>
      </ul>
      <h3>Si aceptas cookies de medición o de terceros</h3>
      <p>
        Si lo permites en el aviso de cookies, medimos de forma agregada cuántas personas visitan la web y qué páginas usan (Google Analytics y Vercel
        Analytics). Si algún día mostramos anuncios o vídeos de terceros, los proveedores podrán tratar datos como tu identificador de navegador. Base legal:
        tu consentimiento, que puedes retirar cuando quieras.
      </p>
      <h3>Avisos</h3>
      <p>
        Si activas avisos (por ejemplo, cuando torea un torero que sigues), el permiso lo gestiona tu navegador o tu dispositivo y puedes retirarlo desde sus
        ajustes. Base legal: tu consentimiento.
      </p>
      <p>No usamos tus datos para tomar decisiones automatizadas sobre ti ni para elaborar perfiles con efectos legales.</p>

      <h2>Con quién compartimos tus datos</h2>
      <p>Solo con proveedores que nos prestan el servicio y tratan los datos siguiendo nuestras instrucciones:</p>
      <ul>
        <li>
          <b>Supabase</b>: base de datos y sistema de cuentas. Los datos están en servidores de la Unión Europea (Irlanda).
        </li>
        <li>
          <b>Vercel Inc.</b>: alojamiento de la web y la app, y, si se activa, medición de visitas.
        </li>
        <li>
          <b>Google</b>: inicio de sesión con Google y, si lo aceptas, Google Analytics.
        </li>
      </ul>
      <p>
        Algunos de estos proveedores son empresas de Estados Unidos. Las transferencias se apoyan en las garantías que permite el RGPD, como el Marco de
        Privacidad de Datos UE-EE. UU. o las cláusulas contractuales tipo de la Comisión Europea. No vendemos tus datos.
      </p>

      <h2>Cuánto tiempo los guardamos</h2>
      <p>
        Mientras tengas la cuenta. Si la borras, o nos lo pides, eliminamos tus datos en un plazo máximo de 30 días, salvo los que debamos conservar por ley.
        Los datos de medición se conservan según la configuración de cada herramienta, como máximo 26 meses.
      </p>

      <h2>Tus derechos</h2>
      <p>
        Puedes pedirnos acceso a tus datos, que los corrijamos, que los borremos, que limitemos su uso, oponerte a ciertos tratamientos o recibirlos en un
        formato que puedas llevarte (portabilidad). También puedes retirar un consentimiento cuando quieras, sin que afecte a lo que hicimos antes. Escribe a{' '}
        <b>{RESPONSABLE.correo}</b> indicando qué quieres y desde qué correo tienes la cuenta; respondemos en un máximo de un mes.
      </p>
      <p>
        Si crees que no hemos tratado bien tus datos, puedes reclamar ante la{' '}
        <a href="https://www.aepd.es" target="_blank" rel="noopener" className="enlace-texto">
          Agencia Española de Protección de Datos
        </a>
        .
      </p>

      <h2>Menores</h2>
      <p>
        Tendido no está dirigida a menores de 14 años. Si tienes menos de 14, necesitas el permiso de tu padre, madre o tutor para crear una cuenta. Si
        descubrimos una cuenta creada sin él, la eliminaremos.
      </p>

      <h2>Seguridad</h2>
      <p>
        Las cuentas y los datos están protegidos con conexión cifrada y reglas que permiten a cada persona ver solo sus propios datos. Aun así, ningún sistema es
        completamente invulnerable; si hubiera una brecha que te afecte, te lo diremos como exige la ley.
      </p>

      <h2>Cambios en esta política</h2>
      <p>Si cambiamos algo importante, lo avisaremos en la web y en la app, y actualizaremos la fecha de arriba.</p>
    </PaginaLegal>
  )
}
