'use client'

import { useEffect } from 'react'
import { EVENTO, leer, type Consentimiento } from '@/lib/consentimiento'

const GA_ID = process.env.NEXT_PUBLIC_GA_ID
const VERCEL = process.env.NEXT_PUBLIC_VERCEL_ANALYTICS === '1'

function script(src: string, atributos: Record<string, string> = {}) {
  if (document.querySelector(`script[src="${src}"]`)) return
  const s = document.createElement('script')
  s.src = src
  s.async = true
  for (const [k, v] of Object.entries(atributos)) s.setAttribute(k, v)
  document.head.appendChild(s)
}

/**
 * Carga la medición SOLO si hay consentimiento. Sin NEXT_PUBLIC_GA_ID ni NEXT_PUBLIC_VERCEL_ANALYTICS=1
 * no carga nada, así que hoy el sitio no mide a nadie.
 */
export function Medicion() {
  useEffect(() => {
    const aplicar = (c: Consentimiento | null) => {
      if (!c?.analitica) return
      if (GA_ID && /^G-[A-Z0-9]+$/.test(GA_ID)) {
        const w = window as unknown as { dataLayer: unknown[] }
        w.dataLayer = w.dataLayer || []
        const gtag = (...a: unknown[]) => w.dataLayer.push(a)
        gtag('js', new Date())
        gtag('config', GA_ID, { anonymize_ip: true })
        script(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`)
      }
      if (VERCEL) script('/_vercel/insights/script.js', { defer: '' })
    }
    aplicar(leer())
    const alCambiar = (e: Event) => aplicar((e as CustomEvent<Consentimiento>).detail)
    window.addEventListener(EVENTO, alCambiar)
    return () => window.removeEventListener(EVENTO, alCambiar)
  }, [])
  return null
}
