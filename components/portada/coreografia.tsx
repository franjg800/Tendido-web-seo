'use client'

import { useEffect } from 'react'

/**
 * Escena de la portada: no depende del scroll. Al llegar a la tarjeta se bloquea el scroll unos
 * segundos, se coloca la tarjeta a pantalla completa y se reproduce una animación temporizada (como un vídeo).
 * GSAP se carga en diferido y nunca con reduced-motion.
 */
export function Coreografia() {
  useEffect(() => {
    const animar = window.matchMedia('(prefers-reduced-motion: no-preference)')
    const portada = document.getElementById('portada')
    const escena = document.getElementById('escena-portada')
    if (!animar.matches || !portada || !escena) {
      portada?.classList.add('escena-lista')
      return
    }
    let cancelado = false
    let desbloquear = () => {}
    let limpiarIO = () => {}

    const bloquear = () => {
      const html = document.documentElement
      const prev = html.style.overflow
      html.style.overflow = 'hidden'
      document.body.style.touchAction = 'none'
      const parar = (e: Event) => e.preventDefault()
      window.addEventListener('wheel', parar, { passive: false })
      window.addEventListener('touchmove', parar, { passive: false })
      window.addEventListener('keydown', parar as EventListener)
      let hecho = false
      desbloquear = () => {
        if (hecho) return
        hecho = true
        html.style.overflow = prev
        document.body.style.touchAction = ''
        window.removeEventListener('wheel', parar)
        window.removeEventListener('touchmove', parar)
        window.removeEventListener('keydown', parar as EventListener)
      }
    }

    const reproducir = async (instante: boolean) => {
      const { gsap } = await import('gsap')
      if (cancelado) return
      const q = <T extends Element = HTMLElement>(s: string) => portada.querySelector<T>(s)!
      const giro = q('.movil-giro')
      const insignias = portada.querySelectorAll<HTMLElement>('.insignia')
      const texto = q('.tarjeta-texto')
      const marca = q('.marca')
      const pantalla2 = q('.pantalla-2')
      const tl = gsap.timeline({ onComplete: desbloquear })
      tl.set(portada, { className: '+=escena-lista' })
        .fromTo(marca, { x: 50, scale: 0.8, autoAlpha: 0 }, { x: 0, scale: 1, autoAlpha: 1, ease: 'expo.out', duration: 1.2 }, 0)
        .fromTo(texto, { x: -50, autoAlpha: 0 }, { x: 0, autoAlpha: 1, ease: 'expo.out', duration: 1.2 }, 0.2)
        .fromTo(
          giro,
          { y: 240, z: -400, rotationX: 40, rotationY: -25, scale: 0.7, autoAlpha: 0 },
          { y: 0, z: 0, rotationX: 0, rotationY: 0, scale: 1, autoAlpha: 1, ease: 'expo.out', duration: 1.8 },
          0.1,
        )
        .fromTo(
          insignias,
          { y: 60, scale: 0.7, rotationZ: -8, autoAlpha: 0 },
          { y: 0, scale: 1, rotationZ: 0, autoAlpha: 1, ease: 'back.out(1.5)', duration: 1, stagger: 0.25 },
          1.1,
        )
        .to(pantalla2, { opacity: 1, duration: 0.7 }, 3)
      if (instante) tl.progress(1)
    }

    const iniciar = () => {
      const top = () => escena.getBoundingClientRect().top + window.scrollY
      // Si la página ya está más abajo (recarga a mitad), se muestra sin bloquear
      if (window.scrollY > top() - window.innerHeight * 0.3) {
        void reproducir(true)
        return
      }
      const io = new IntersectionObserver(
        ([e]) => {
          if (!e.isIntersecting) return
          io.disconnect()
          window.scrollTo({ top: top(), behavior: 'smooth' })
          window.setTimeout(() => {
            bloquear()
            void reproducir(false)
            window.setTimeout(() => desbloquear(), 6000) // seguro
          }, 700)
        },
        { threshold: 0.25 },
      )
      io.observe(escena)
      limpiarIO = () => io.disconnect()
    }

    const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 300))
    const cic = window.cancelIdleCallback ?? window.clearTimeout
    const id = ric(iniciar, { timeout: 1200 })
    return () => {
      cancelado = true
      cic(id as number)
      limpiarIO()
      desbloquear()
    }
  }, [])
  return null
}
