import type { MetadataRoute } from 'next'
import { cifras, todasLasFerias } from '@/lib/datos'
import { url } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(cifras().generado)
  const e = (ruta: string, priority: number) => ({ url: url(ruta), lastModified, priority })
  return [
    e('/', 1),
    e('/escalafon', 0.9),
    e('/ferias', 0.9),
    e('/glosario', 0.8),
    e('/escalafon/2025', 0.6),
    ...todasLasFerias().map((f) => e(`/ferias/${f.slug}`, f.anio === 2026 ? 0.7 : 0.5)),
    e('/creditos', 0.2),
    e('/privacidad', 0.1),
    e('/cookies', 0.1),
  ]
}
