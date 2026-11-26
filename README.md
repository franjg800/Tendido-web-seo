# Tendido · web de presentación

Web de presentación y SEO de **Tendido**, la app de toros de GarzaDigital. La app en sí vive en
<https://tendido-silk.vercel.app> (botón «Abrir Tendido»).

Next.js 15 (App Router) + TypeScript + Tailwind CSS 4, con estructura shadcn (`components/ui`, `lib/utils.ts`).
Todo es estático (SSG): portada, escalafón 2026 y 2025, índice de ferias, una página por feria, glosario y créditos.
El diseño completo está en `docs/diseno.md`.

## Arrancar

Hace falta Node 22.18 o superior (`npm run datos` ejecuta TypeScript directamente con Node).

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de producción (genera todas las páginas)
npm run start
npm run lint
```

El build no necesita internet: las fuentes (Bodoni Moda y Schibsted Grotesk, licencia OFL) están en `app/fuentes/`
y se cargan con `next/font/local`.

## Variables de entorno

| Variable | Para qué |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Dominio de la web, sin barra final (p. ej. `https://tendido.es`). **Mientras no exista, la web no se indexa**: `robots.txt` devuelve `Disallow: /` y todas las páginas llevan `noindex`. En Vercel, además, solo se indexa con `VERCEL_ENV=production` (las vistas previas nunca). |
| (sin dominio) | Mientras falte `NEXT_PUBLIC_SITE_URL`, las URL absolutas (canónicas, `og:image`, sitemap, JSON-LD) usan la URL de Vercel (`VERCEL_PROJECT_PRODUCTION_URL`) para que las vistas previas al compartir funcionen; fuera de Vercel, `http://localhost:3000`. La web sigue sin indexarse. |
| `NEXT_PUBLIC_APP_URL` | URL de la app. Por defecto `https://tendido-silk.vercel.app`. |

## Datos, fotos y capturas

Los datos de la web son una copia fija de `datos.json` de la app (`data/datos.json`, reducida a lo que usa la web y
solo con fotos de licencia libre). La lógica del escalafón y de las ferias está portada de la app en `lib/logica.ts`
(Repositorio.kt y Ferias.kt), así que las cifras coinciden con la app.

Para regenerarlos (después de actualizar la app):

```bash
APP_DIR=/ruta/al/proyecto/tendido CAPTURAS=/ruta/a/carpeta/con/capturas npm run datos
npm run build
```

`npm run datos` (`scripts/preparar.ts`) escribe `data/datos.json`, `data/medios.json` (tamaños y `blurDataURL`),
copia a `public/fotos` solo las fotos que se publican (y reduce los avatares del escalafón), copia las capturas
a `public/capturas` y genera sus miniaturas. Si no encuentra la carpeta de capturas, deja las que hay.

### Capturas de la app

Se generan con la herramienta de escritorio de la app **sin las fotos de «solo uso personal»** (Cultoro), con el
parche `docs/capturas-solo-libres.patch` (solo toca `desktopMain/Capturas.kt`, que no se publica):

```bash
cd /ruta/al/proyecto/tendido
cp composeApp/src/desktopMain/kotlin/app/toros/Capturas.kt /tmp/Capturas.kt.bak
patch -p1 < /ruta/a/tendido-web/docs/capturas-solo-libres.patch
S=$(python3 -c "import datetime as d;t=d.date.today();m=t-d.timedelta(t.weekday());print(-((m-d.date(2026,4,20)).days//7))")
# una por una (destino ← SOLO y variables extra):
# hoy ← 01_hoy SEMANA=$S · calendario ← 02_calendario · festejo ← 06_festejo FESTEJO=2656
# escalafon ← 03_escalafon · torero ← 07_torero TORERO=roca-rey · liga ← 40_liga · mapa ← 29_mapa
# glosario ← 13_glosario · pasaporte ← 25_pasaporte PASAPORTE=1 CONSESION=1
# logro ← 32_logro PASAPORTE=1 CONSESION=1 LOGRO=1 · tarjetero ← 35_tarjetero PASAPORTE=1 CONSESION=1
# tarjetas ← 30_tarjetas PASAPORTE=1 CONSESION=1
SOLO_LIBRES=1 ANCHO=412 ALTO=900 SEMANA=$S SOLO=01_hoy ./gradlew --offline :composeApp:capturas --rerun -q
cp capturas/01_hoy.png /ruta/a/capturas-web/hoy.png
# … (no usar 41_circuito: se cuelga)
cp /tmp/Capturas.kt.bak composeApp/src/desktopMain/kotlin/app/toros/Capturas.kt   # restaurar
```

Revisa cada PNG antes de publicarlo: ninguna foto puede llevar el pie «Cultoro» o «solo uso personal».

## Desplegar en Vercel

1. Importa el repositorio en Vercel (framework: Next.js; no hace falta configurar nada más).
2. Cuando haya dominio, añade `NEXT_PUBLIC_SITE_URL` en *Production* y vuelve a desplegar.
3. Para que los datos sigan a la app, crea un *Deploy Hook* y llámalo cuando se publique una versión nueva de
   `datos.json` (antes, `npm run datos` y commit).

## Pendiente antes de publicar con dominio

- Aviso legal (LSSI) con NIF y contacto, enlazado en el pie.
- Confirmar que Tendido es gratis (`offers.price = 0` en el JSON-LD de la portada) y las respuestas 3 y 7 de las preguntas.
