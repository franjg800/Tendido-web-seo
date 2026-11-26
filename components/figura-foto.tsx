import Image from 'next/image'
import { cn } from '@/lib/utils'
import { creditoCorto } from '@/lib/creditos'
import { medioFoto } from '@/lib/medios'

/** Foto con su pie: «{texto}. Foto: {autor} · {licencia}», con autor y licencia enlazados (§5.3). */
export function FiguraFoto({
  archivo,
  alt,
  texto,
  sizes,
  className,
  marco,
  priority,
  posicion,
}: {
  archivo: string
  alt: string
  texto?: string
  sizes: string
  className?: string
  marco: string
  priority?: boolean
  posicion?: string
}) {
  const m = medioFoto(archivo)
  const c = creditoCorto(archivo)
  return (
    <figure className={className}>
      <div className={cn('foto-marco', marco)}>
        <Image
          src={`/fotos/${archivo}`}
          alt={alt}
          fill
          sizes={sizes}
          quality={72}
          placeholder={m?.blur ? 'blur' : 'empty'}
          blurDataURL={m?.blur}
          priority={priority}
          style={posicion ? { objectPosition: posicion } : undefined}
        />
      </div>
      <figcaption className="foto-pie">
        {texto ? `${texto}. ` : ''}Foto:{' '}
        {c.urlAutor ? (
          <a href={c.urlAutor} target="_blank" rel="noopener">
            {c.autor}
          </a>
        ) : (
          c.autor
        )}{' '}
        ·{' '}
        {c.urlLicencia ? (
          <a href={c.urlLicencia} target="_blank" rel="noopener">
            {c.licencia}
          </a>
        ) : (
          c.licencia
        )}
      </figcaption>
    </figure>
  )
}
