import { ImageResponse } from 'next/og'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

export const OG_SIZE = { width: 1200, height: 630 }
export const OG_TYPE = 'image/png'

const fuente = (f: string) => readFileSync(join(process.cwd(), 'assets/og', f))
const fuentes = () => [
  { name: 'Bodoni', data: fuente('bodoni_black.ttf'), weight: 900 as const, style: 'normal' as const },
  { name: 'Bodoni', data: fuente('bodoni_italic_bold.ttf'), weight: 700 as const, style: 'italic' as const },
]

const LOGO = `data:image/svg+xml;base64,${Buffer.from(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="18 18 72 72"><path fill="none" stroke="#D8B160" stroke-width="2.7" d="M25.8,54A28.2,28.2 0 1,1 82.2,54A28.2,28.2 0 1,1 25.8,54Z"/><path fill="#5E4822" d="M32.4,54A21.6,21.6 0 1,1 75.6,54A21.6,21.6 0 1,1 32.4,54Z"/><path fill="#D8B160" d="M43.952,73.12A21.6,21.6 0 0,0 73.12,43.952A21.6,21.6 0 0,0 43.952,73.12Z"/></svg>',
).toString('base64')}`

/** Los «tendidos»: gradas concéntricas vistas desde el ruedo. */
function Tendidos() {
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex' }}>
      {Array.from({ length: 12 }, (_, i) => {
        const r = 110 + i * 70
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 600 - r,
              top: 744 - r,
              width: r * 2,
              height: r * 2,
              borderRadius: r,
              border: `1px solid rgba(244,238,227,${Math.max(0.012, 0.075 - i * 0.006)})`,
            }}
          />
        )
      })}
    </div>
  )
}

function Marca() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={LOGO} width={44} height={44} alt="" />
      <span style={{ fontFamily: 'Bodoni', fontWeight: 900, fontSize: 40, color: '#D8B160' }}>Tendido</span>
    </div>
  )
}

export function ogPortada() {
  const hoy = `data:image/png;base64,${fuente('hoy.png').toString('base64')}`
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#12100E', position: 'relative', overflow: 'hidden' }}>
        <Tendidos />
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 0 0 80px', width: 760 }}>
          <Marca />
          <div style={{ display: 'flex', flexDirection: 'column', marginTop: 40, fontFamily: 'Bodoni', fontSize: 76, lineHeight: 1, color: '#F4EEE3' }}>
            <span style={{ fontWeight: 900 }}>Toda la temporada,</span>
            <span style={{ fontWeight: 700, fontStyle: 'italic', color: '#D8B160', marginTop: 8 }}>tarde a tarde.</span>
          </div>
          <span style={{ marginTop: 34, fontSize: 28, color: '#B9AF9F', fontFamily: 'Bodoni', fontWeight: 900 }}>Carteles, resultados y escalafón</span>
        </div>
        <div
          style={{
            position: 'absolute',
            right: 90,
            top: 70,
            width: 346,
            height: 720,
            display: 'flex',
            padding: 8,
            borderRadius: 52,
            background: '#0B0A09',
            border: '2px solid #4A4137',
            transform: 'rotate(6deg)',
            boxShadow: '0 40px 80px rgba(0,0,0,.9)',
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={hoy} width={330} height={721} alt="" style={{ borderRadius: 44, objectFit: 'cover', objectPosition: 'top' }} />
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: fuentes() },
  )
}

export function ogInterior({ eyebrow, titulo, dato }: { eyebrow: string; titulo: string; dato?: string }) {
  const tam = titulo.length > 34 ? 64 : 80
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', background: '#12100E', position: 'relative', padding: 80 }}>
        <Tendidos />
        <span style={{ fontSize: 24, letterSpacing: 4, color: '#D8B160', fontFamily: 'Bodoni', fontWeight: 900, textTransform: 'uppercase' }}>{eyebrow}</span>
        <div
          style={{
            display: 'flex',
            marginTop: 26,
            fontFamily: 'Bodoni',
            fontWeight: 900,
            fontSize: tam,
            lineHeight: 1.02,
            color: '#F4EEE3',
            maxWidth: 1000,
            maxHeight: tam * 2.1,
            overflow: 'hidden',
          }}
        >
          {titulo}
        </div>
        {dato && (
          <span style={{ marginTop: 26, fontSize: 30, color: '#B9AF9F', fontFamily: 'Bodoni', fontWeight: 700, fontStyle: 'italic', maxWidth: 1040 }}>{dato}</span>
        )}
        <div style={{ position: 'absolute', left: 80, bottom: 64, display: 'flex' }}>
          <Marca />
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: fuentes() },
  )
}
