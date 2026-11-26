'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Logo } from './iconos'
import { AbrirTendido } from './ui/boton-grana'
import { useMenuAbierto } from '@/lib/menu-store'

/** GLASS DOCK adaptado (§8.2): solo en móvil, con «Abrir Tendido». */
export function Dock() {
  const ruta = usePathname()
  const esPortada = ruta === '/'
  const [pasado, setPasado] = useState(!esPortada)
  const [finalVisible, setFinalVisible] = useState(false)
  const menu = useMenuAbierto()

  useEffect(() => {
    if (!esPortada) {
      setPasado(true)
      return
    }
    const f = () => setPasado(window.scrollY > 360)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [esPortada])

  useEffect(() => {
    const el = document.getElementById('llamada-final')
    if (!el) return
    const io = new IntersectionObserver(([e]) => setFinalVisible(e.isIntersecting), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [ruta])

  const visible = pasado && !finalVisible && !menu
  return (
    <nav className="dock" aria-label="Acceso rápido" data-visible={visible} inert={!visible ? true : undefined}>
      <Logo className="h-8 w-8" />
      <div className="min-w-0 flex-1">
        <b className="block font-serif text-base leading-none font-black">Tendido</b>
        <span className="mt-1 block text-xs leading-none text-medio">Sin descargar nada</span>
      </div>
      <AbrirTendido flecha={false} />
    </nav>
  )
}
