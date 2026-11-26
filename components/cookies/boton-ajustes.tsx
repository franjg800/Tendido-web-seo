'use client'

import { abrirAjustes } from '@/lib/consentimiento'

export function BotonAjustesCookies({ className }: { className?: string }) {
  return (
    <button type="button" onClick={abrirAjustes} className={className ?? 'text-left'}>
      Configurar cookies
    </button>
  )
}
