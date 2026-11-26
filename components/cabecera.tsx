'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Logo } from './iconos'
import { GlassButton } from './ui/glass-button'
import { AbrirTendido } from './ui/boton-grana'
import { ponerMenu, useMenuAbierto } from '@/lib/menu-store'
import { APP_URL } from '@/lib/seo'

const ENLACES = [
  { href: '/escalafon', texto: 'Escalafón', textoMenu: 'Escalafón 2026' },
  { href: '/ferias', texto: 'Ferias', textoMenu: 'Ferias' },
  { href: '/glosario', texto: 'Glosario', textoMenu: 'Glosario' },
]

export function Cabecera() {
  const ruta = usePathname()
  const esPortada = ruta === '/'
  const [modo, setModo] = useState<'transparente' | 'solida'>(esPortada ? 'transparente' : 'solida')
  const [oculta, setOculta] = useState(false)
  const abierto = useMenuAbierto()
  const botonMenu = useRef<HTMLButtonElement>(null)
  const hoja = useRef<HTMLDivElement>(null)

  // Estado según el scroll (§3.3, §8.1)
  useEffect(() => {
    let ultimo = window.scrollY
    let raf = 0
    const calcula = () => {
      raf = 0
      const y = window.scrollY
      const movil = window.innerWidth < 1024
      const portada = esPortada ? document.getElementById('portada') : null
      const finPortada = portada ? portada.offsetTop + portada.offsetHeight - window.innerHeight : 0
      const dentroPortada = !!portada && y < finPortada
      setModo(dentroPortada ? 'transparente' : 'solida')
      if (dentroPortada) {
        setOculta(movil && y > 12)
      } else if (movil) {
        const d = y - ultimo
        if (Math.abs(d) > 12) setOculta(d > 0 && y > 80)
      } else {
        setOculta(false)
      }
      if (Math.abs(y - ultimo) > 12 || dentroPortada) ultimo = y
    }
    const alScroll = () => {
      if (!raf) raf = requestAnimationFrame(calcula)
    }
    calcula()
    window.addEventListener('scroll', alScroll, { passive: true })
    window.addEventListener('resize', alScroll)
    return () => {
      window.removeEventListener('scroll', alScroll)
      window.removeEventListener('resize', alScroll)
      cancelAnimationFrame(raf)
    }
  }, [esPortada])

  const cerrar = useCallback(() => {
    ponerMenu(false)
    botonMenu.current?.focus()
  }, [])

  // Menú: Esc, foco atrapado, scroll bloqueado (§8.3)
  useEffect(() => {
    if (!abierto) return
    const barra = window.innerWidth - document.documentElement.clientWidth
    const previo = document.body.style.cssText
    document.body.style.overflow = 'hidden'
    if (barra > 0) document.body.style.paddingRight = `${barra}px`
    const primero = hoja.current?.querySelector<HTMLElement>('a,button')
    primero?.focus()
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        cerrar()
      }
      if (e.key === 'Tab' && hoja.current) {
        const f = [...hoja.current.querySelectorAll<HTMLElement>('a,button')]
        const i = f.indexOf(document.activeElement as HTMLElement)
        if (e.shiftKey && i <= 0) {
          e.preventDefault()
          f[f.length - 1].focus()
        } else if (!e.shiftKey && i === f.length - 1) {
          e.preventDefault()
          f[0].focus()
        }
      }
    }
    document.addEventListener('keydown', tecla)
    return () => {
      document.removeEventListener('keydown', tecla)
      document.body.style.cssText = previo
    }
  }, [abierto, cerrar])

  // Al navegar, se cierra
  useEffect(() => {
    ponerMenu(false)
  }, [ruta])

  return (
    <>
      <header className="cabecera" data-modo={modo} data-oculta={oculta && !abierto}>
        <div className="contenedor cabecera-dentro">
          <Link href="/" className="logo" aria-label="Tendido, inicio">
            <Logo />
            Tendido
          </Link>
          <nav className="nav-principal" aria-label="Principal">
            {ENLACES.map((e) => (
              <Link key={e.href} href={e.href} aria-current={ruta.startsWith(e.href) ? 'page' : undefined}>
                {e.texto}
              </Link>
            ))}
            <GlassButton href={APP_URL} rel="noopener" className="cabecera-abrir ml-2">
              Abrir Tendido
            </GlassButton>
          </nav>
          <GlassButton
            ref={botonMenu}
            size="sm"
            className="cabecera-menu min-h-11"
            aria-expanded={abierto}
            aria-controls="menu-hoja"
            onClick={() => ponerMenu(!abierto)}
          >
            Menú
          </GlassButton>
        </div>
      </header>
      <div
        id="menu-hoja"
        ref={hoja}
        className="menu-hoja"
        data-abierto={abierto}
        role="dialog"
        aria-modal="true"
        aria-label="Menú"
        onClick={(e) => {
          if (e.target === e.currentTarget) cerrar()
        }}
      >
        <div className="flex h-16 items-center">
          <span className="logo">
            <Logo />
            Tendido
          </span>
        </div>
        <nav aria-label="Menú" className="mt-6">
          {ENLACES.map((e) => (
            <Link key={e.href} href={e.href} aria-current={ruta.startsWith(e.href) ? 'page' : undefined} onClick={() => ponerMenu(false)}>
              {e.textoMenu}
            </Link>
          ))}
          <Link href="/#preguntas" onClick={() => ponerMenu(false)}>
            Preguntas
          </Link>
        </nav>
        <div className="mt-8">
          <AbrirTendido size="bloque" />
        </div>
        <button type="button" className="mx-auto mt-4 min-h-11 px-6 font-semibold text-medio" onClick={cerrar}>
          Cerrar
        </button>
      </div>
    </>
  )
}
