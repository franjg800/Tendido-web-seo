'use client'

import { useEffect } from 'react'

type Gsap = typeof import('gsap').gsap

/**
 * Coreografía de la portada (§4). Sin pin: el escenario es sticky y ScrollTrigger solo hace scrub.
 * GSAP + ScrollTrigger se importan en diferido (requestIdleCallback) y nunca con reduced-motion.
 */
export function Coreografia() {
  useEffect(() => {
    const animar = window.matchMedia('(prefers-reduced-motion: no-preference)')
    if (!animar.matches) return
    let cancelado = false
    let limpiar: (() => void) | undefined

    const iniciar = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
      if (cancelado) return
      gsap.registerPlugin(ScrollTrigger)
      ScrollTrigger.config({ ignoreMobileResize: true })
      limpiar = montar(gsap, ScrollTrigger)
    }

    const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 300))
    const cic = window.cancelIdleCallback ?? window.clearTimeout
    const id = ric(() => void iniciar(), { timeout: 1200 })
    return () => {
      cancelado = true
      cic(id as number)
      limpiar?.()
    }
  }, [])
  return null
}

function montar(gsap: Gsap, ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger) {
  const portada = document.getElementById('portada')
  if (!portada) return
  const q = <T extends Element = HTMLElement>(s: string) => portada.querySelector<T>(s)!
  const intro = q('.portada-intro')
  const tendidos = q('.portada-tendidos')
  const pista = q('.pista')
  const pos = q('.tarjeta-pos')
  const tarjeta = q('.tarjeta')
  const movilGiro = q('.movil-giro')
  const movil = q('.movil')
  const insignias = portada.querySelectorAll<HTMLElement>('.insignia')
  const texto = q('.tarjeta-texto')
  const marca = q('.marca')
  const pantalla2 = q('.pantalla-2')
  const llamada = q('.llamada-portada')
  const entra = q('.tarjeta-entra')

  const mm = gsap.matchMedia()
  const H = () => window.innerHeight
  const W = () => window.innerWidth

  mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
    const ciY = () => `${H() * 0.075}px`
    const ciX = () => `${W() * 0.075}px`
    gsap.set(llamada, { autoAlpha: 0, scale: 0.8, filter: 'blur(30px)' })
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: portada,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
        invalidateOnRefresh: true,
        onUpdate: (st) => {
          llamada.inert = st.progress < 8 / 12
        },
      },
    })
    tl.fromTo([intro, tendidos], { scale: 1, filter: 'blur(0px)', opacity: 1 }, { scale: 1.12, filter: 'blur(16px)', opacity: 0.15, ease: 'power2.inOut', duration: 2 }, 0)
      .fromTo(pista, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.3 }, 0)
      .fromTo(pos, { y: () => H() - H() * 0.075 - 180 }, { y: 0, ease: 'power3.inOut', duration: 2 }, 0)
      .fromTo(
        tarjeta,
        { '--ci-y': ciY, '--ci-x': ciX, '--cr': '40px', '--fi': '14px', '--fr': '26px' },
        { '--ci-y': '0px', '--ci-x': '0px', '--cr': '0px', '--fi': '16px', '--fr': '24px', ease: 'power3.inOut', duration: 1.5 },
        2,
      )
      .fromTo(
        movilGiro,
        { y: 300, z: -500, rotationX: 50, rotationY: -30, scale: 0.6, autoAlpha: 0 },
        { y: 0, z: 0, rotationX: 0, rotationY: 0, scale: 1, autoAlpha: 1, ease: 'expo.out', duration: 2.5 },
        3,
      )
      .fromTo(
        insignias,
        { y: 100, scale: 0.7, rotationZ: -10, autoAlpha: 0 },
        { y: 0, scale: 1, rotationZ: 0, autoAlpha: 1, ease: 'back.out(1.5)', duration: 1.3, stagger: 0.2 },
        4.5,
      )
      .fromTo(texto, { x: -50, autoAlpha: 0 }, { x: 0, autoAlpha: 1, ease: 'expo.out', duration: 1.5 }, 4.5)
      .fromTo(marca, { x: 50, scale: 0.8, autoAlpha: 0 }, { x: 0, scale: 1, autoAlpha: 1, ease: 'expo.out', duration: 1.5 }, 4.5)
      .fromTo(pantalla2, { opacity: 0 }, { opacity: 1, duration: 0.5 }, 7)
      .set(intro, { autoAlpha: 0 }, 8)
      .set(llamada, { autoAlpha: 1 }, 8)
      .to([movilGiro, ...insignias, texto, marca], { scale: 0.9, y: -40, z: -200, autoAlpha: 0, ease: 'power3.in', duration: 0.85, stagger: 0.05 }, 8)
      .to(tarjeta, { '--ci-y': ciY, '--ci-x': ciX, '--cr': '40px', '--fi': '14px', '--fr': '26px', ease: 'expo.inOut', duration: 1.5 }, 9)
      .to(llamada, { scale: 1, filter: 'blur(0px)', ease: 'expo.inOut', duration: 1.5 }, 9)
      .to(pos, { y: () => -(H() + 300), ease: 'power3.in', duration: 1.5 }, 10.5)

    // Inclinación con el ratón, solo con puntero fino y con la portada a la vista (§4.2)
    let quitarRaton = () => {}
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      let visible = true
      let raf = 0
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
      io.observe(portada)
      const mover = (e: MouseEvent) => {
        if (!visible) return
        cancelAnimationFrame(raf)
        raf = requestAnimationFrame(() => {
          const r = tarjeta.getBoundingClientRect()
          tarjeta.style.setProperty('--mouse-x', `${e.clientX - r.left}px`)
          tarjeta.style.setProperty('--mouse-y', `${e.clientY - r.top}px`)
          const x = (e.clientX / W() - 0.5) * 2
          const y = (e.clientY / H() - 0.5) * 2
          gsap.to(movil, { rotationY: x * 12, rotationX: -y * 12, ease: 'power3.out', duration: 1.2 })
        })
      }
      window.addEventListener('mousemove', mover)
      quitarRaton = () => {
        window.removeEventListener('mousemove', mover)
        io.disconnect()
        cancelAnimationFrame(raf)
      }
    }
    return () => quitarRaton()
  })

  mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: portada, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true },
    })
    tl.fromTo([intro, tendidos], { scale: 1, filter: 'blur(0px)', opacity: 1 }, { scale: 1.06, filter: 'blur(10px)', opacity: 0, ease: 'power2.inOut', duration: 3 }, 0)
      .fromTo(pista, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.3 }, 0)
      .fromTo(pos, { y: () => H() - 212 }, { y: 0, ease: 'power3.inOut', duration: 3 }, 0)
      .fromTo(
        tarjeta,
        { '--ci-y': '12px', '--ci-x': () => `${W() * 0.04}px`, '--cr': '32px', '--fi': '14px', '--fr': '18px' },
        { '--ci-y': '0px', '--ci-x': '0px', '--cr': '0px', '--fi': '16px', '--fr': '24px', duration: 1 },
        3,
      )
      .fromTo(movilGiro, { y: 120, scale: 0.85, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, ease: 'expo.out', duration: 2.5 }, 2.4)
      .fromTo(marca, { y: -20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, ease: 'expo.out', duration: 2.5 }, 2.4)
      .fromTo(
        insignias,
        { y: 40, scale: 0.7, rotationZ: -10, autoAlpha: 0 },
        { y: 0, scale: 1, rotationZ: 0, autoAlpha: 1, ease: 'back.out(1.5)', duration: 1.3, stagger: 0.2 },
        4,
      )
      .fromTo(texto, { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1 }, 5)
      .fromTo(movil, { rotationY: -8, rotationX: 4 }, { rotationY: 4, rotationX: 0, duration: 7.6 }, 2.4)
      .set({}, {}, 10)
  })

  // La entrada CSS de la tarjeta ya no hace falta una vez que manda el scroll
  entra.addEventListener('animationend', () => entra.classList.remove('entra-4'), { once: true })
  ScrollTrigger.refresh()
  return () => mm.revert()
}
