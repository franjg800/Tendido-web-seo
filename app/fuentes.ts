import localFont from 'next/font/local'

// Bodoni Moda y Schibsted Grotesk (variables, subconjunto latin), autoalojadas.
// Se sirven con next/font/local porque el build no tiene acceso a Google Fonts;
// los .woff2 salen de @fontsource-variable (licencia OFL, junto a los archivos).
export const bodoni = localFont({
  src: [
    { path: './fuentes/bodoni-moda.woff2', weight: '400 900', style: 'normal' },
    { path: './fuentes/bodoni-moda-italic.woff2', weight: '400 900', style: 'italic' },
  ],
  display: 'swap',
  variable: '--font-bodoni',
  fallback: ['Didot', 'Georgia', 'serif'],
  adjustFontFallback: 'Times New Roman',
})

export const schibsted = localFont({
  src: [{ path: './fuentes/schibsted-grotesk.woff2', weight: '400 900', style: 'normal' }],
  display: 'swap',
  variable: '--font-schibsted',
  fallback: ['system-ui', 'Arial', 'sans-serif'],
  adjustFontFallback: 'Arial',
})
