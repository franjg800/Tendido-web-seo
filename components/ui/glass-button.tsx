import * as React from 'react'
import Link from 'next/link'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

/**
 * GLASS BUTTON de Fran, con el CSS de la maqueta (.glass-button en globals.css).
 * Admite `href` (se pinta como enlace), porque casi todos los usos son enlaces.
 */
const glassButtonVariants = cva('boton glass-button', {
  variants: {
    size: {
      sm: 'h-10 px-4 text-sm',
      default: 'h-11 px-5',
      lg: 'h-12 px-[22px] lg:h-[52px]',
    },
  },
  defaultVariants: { size: 'default' },
})

type Comun = VariantProps<typeof glassButtonVariants> & { className?: string; children: React.ReactNode }
type ComoEnlace = Comun & { href: string } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>
type ComoBoton = Comun & { href?: undefined } & React.ButtonHTMLAttributes<HTMLButtonElement>

export const GlassButton = React.forwardRef<HTMLElement, ComoEnlace | ComoBoton>(
  ({ className, size, children, ...props }, ref) => {
    const clases = cn(glassButtonVariants({ size }), className)
    if ('href' in props && props.href !== undefined) {
      const { href, ...resto } = props as ComoEnlace
      const externo = /^https?:/.test(href)
      return externo ? (
        <a ref={ref as React.Ref<HTMLAnchorElement>} href={href} className={clases} {...resto}>
          {children}
        </a>
      ) : (
        <Link ref={ref as React.Ref<HTMLAnchorElement>} href={href} className={clases} {...resto}>
          {children}
        </Link>
      )
    }
    return (
      <button ref={ref as React.Ref<HTMLButtonElement>} type="button" className={clases} {...(props as ComoBoton)}>
        {children}
      </button>
    )
  },
)
GlassButton.displayName = 'GlassButton'

export { glassButtonVariants }
