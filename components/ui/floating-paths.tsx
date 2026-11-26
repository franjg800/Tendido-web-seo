'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { LazyMotion, m, useReducedMotion } from 'motion/react'

const cargarFunciones = () => import('@/lib/motion-funciones').then((r) => r.default)

/**
 * BACKGROUND FLOATING PATHS de Fran (§3.12): oro (currentColor), opacidad × 0,35,
 * 36 trazos en ordenador y 18 en móvil, quieto fuera de pantalla y con reduced-motion.
 */
function Capa({ position, n, animar }: { position: number; n: number; animar: boolean }) {
  const paths = useMemo(
    () =>
      Array.from({ length: n }, (_, j) => {
        const i = Math.round((j * 36) / n)
        return {
          id: j,
          d: `M-${380 - i * 5 * position} -${189 + i * 6}C-${380 - i * 5 * position} -${189 + i * 6} -${312 - i * 5 * position} ${216 - i * 6} ${
            152 - i * 5 * position
          } ${343 - i * 6}C${616 - i * 5 * position} ${470 - i * 6} ${684 - i * 5 * position} ${875 - i * 6} ${684 - i * 5 * position} ${875 - i * 6}`,
          width: 0.5 + i * 0.03,
          opacidad: (0.1 + i * 0.03) * 0.35,
          duracion: 20 + Math.random() * 10,
        }
      }),
    [n, position],
  )
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 696 316" fill="none" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {paths.map((p) =>
        animar ? (
          <m.path
            key={p.id}
            d={p.d}
            stroke="currentColor"
            strokeWidth={p.width}
            strokeOpacity={p.opacidad}
            initial={{ pathLength: 0.3, opacity: 0.6 }}
            animate={{ pathLength: 1, opacity: [0.3, 0.6, 0.3], pathOffset: [0, 1, 0] }}
            transition={{ duration: p.duracion, repeat: Number.POSITIVE_INFINITY, ease: 'linear' }}
          />
        ) : (
          <path key={p.id} d={p.d} stroke="currentColor" strokeWidth={p.width} strokeOpacity={p.opacidad} opacity={0.6} />
        ),
      )}
    </svg>
  )
}

export default function FloatingPaths() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [n, setN] = useState(18)
  const reducido = useReducedMotion()
  useEffect(() => {
    setN(window.innerWidth >= 1024 ? 36 : 18)
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const animar = visible && !reducido
  return (
    <LazyMotion features={cargarFunciones} strict>
      <div ref={ref} className="absolute inset-0">
        <Capa position={1} n={n} animar={animar} />
        <Capa position={-1} n={n} animar={animar} />
      </div>
    </LazyMotion>
  )
}
