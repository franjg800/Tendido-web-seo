import Image from 'next/image'
import { cn } from '@/lib/utils'
import { medioCaptura } from '@/lib/medios'

/** El iPhone de la portada (bisel de bronce oscuro) con una captura real de la app. */
export function Telefono({ captura, alt, className, style }: { captura: string; alt: string; className?: string; style?: React.CSSProperties }) {
  const m = medioCaptura(captura)
  return (
    <div className={cn('movil', className)} style={style}>
      <i className="boton-hw izq" style={{ top: 120, height: 25 }} />
      <i className="boton-hw izq" style={{ top: 160, height: 45 }} />
      <i className="boton-hw izq" style={{ top: 220, height: 45 }} />
      <i className="boton-hw der" style={{ top: 170, height: 70 }} />
      <div className="pantalla">
        <div className="isla" />
        <Image src={`/capturas/${captura}.png`} alt={alt} fill sizes="280px" quality={80} placeholder="blur" blurDataURL={m.blur} />
        <div className="reflejo" />
      </div>
    </div>
  )
}
