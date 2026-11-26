import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Tendido',
    short_name: 'Tendido',
    description: 'App de toros: carteles, resultados, escalafón y tu pasaporte de aficionado.',
    start_url: '/',
    display: 'standalone',
    lang: 'es',
    theme_color: '#12100E',
    background_color: '#12100E',
    icons: [
      { src: '/icono-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icono-512.png', sizes: '512x512', type: 'image/png' },
    ],
  }
}
