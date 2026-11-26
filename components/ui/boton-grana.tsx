import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import { APP_URL } from '@/lib/seo'
import Link from 'next/link'
import { Flecha } from '@/components/iconos'

const botonGranaVariants = cva('boton boton-grana', {
  variants: {
    size: {
      default: 'h-12 px-[22px]',
      lg: 'h-12 px-6 lg:h-[52px]',
      bloque: 'h-14 w-full px-6 text-base',
    },
  },
  defaultVariants: { size: 'default' },
})

/** La acción principal: «Abrir Tendido» (la web app, misma pestaña). */
export function AbrirTendido({
  className,
  size,
  flecha = true,
  children = 'Abrir Tendido',
  ...props
}: VariantProps<typeof botonGranaVariants> &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & { flecha?: boolean }) {
  return (
    <a href={APP_URL} rel="noopener" className={cn(botonGranaVariants({ size }), className)} {...props}>
      {children}
      {flecha && <Flecha />}
    </a>
  )
}

export function EnlaceOro({ href, children, className, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const dentro = (
    <>
      <span>{children}</span>
      <Flecha />
    </>
  )
  return href.startsWith('/') ? (
    <Link href={href} className={cn('enlace-oro', className)} {...props}>
      {dentro}
    </Link>
  ) : (
    <a href={href} rel="noopener" className={cn('enlace-oro', className)} {...props}>
      {dentro}
    </a>
  )
}
