import { Apple, GooglePlay } from '@/components/iconos'

/**
 * SHINY BORDERS adaptado (§3.12): insignia de tienda de adorno. No es enlace ni botón.
 */
export function InsigniaTienda({ tienda }: { tienda: 'App Store' | 'Google Play' }) {
  return (
    <span className="tienda" role="img" aria-label={`${tienda}, próximamente`}>
      <span className="tienda-brillo" aria-hidden="true" />
      <span className="tienda-mancha" aria-hidden="true" />
      <span className="tienda-dentro" aria-hidden="true">
        {tienda === 'App Store' ? <Apple /> : <GooglePlay />}
        <span>
          <small>Próximamente en</small>
          <strong>{tienda}</strong>
        </span>
      </span>
    </span>
  )
}
