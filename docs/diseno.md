# Tendido · web de presentación — documento de diseño

Versión 1 · 26 de noviembre de 2026
Para: el constructor (Next.js App Router + Tailwind + TypeScript). Aquí está todo decidido. Si algo no cuadra con los datos, manda `datos.json`, nunca el texto de este documento.

Archivos de este paquete:
- `docs/diseno.md`: este documento.
- `docs/maqueta.html`: maqueta estática (portada paso 1 y paso 3, «Así es Tendido» y «Las plazas»), que se adapta a 390 y a 1440 px. Las etiquetas amarillas de las esquinas son anotaciones y no se construyen.
- `docs/maqueta-390.png` y `docs/maqueta-1440.png`: capturas de la maqueta.
- `docs/maqueta-img/`: fotos, capturas y fuentes que usa la maqueta (sirven de referencia, no de origen: el constructor regenera las capturas en alta resolución, ver §5).
- `docs/capturas-solo-libres.patch`: parche para la herramienta de capturas de la app, que quita las fotos «solo uso personal» (ver §5.1).

---

## 1. Concepto

**«El cartel de la tarde».** La web se abre como un cartel de toros: un titular en Bodoni enorme sobre negro zaino, con el oro de los alamares. Al bajar, el cartel se convierte en la tarjeta de la app: el teléfono sale de ella con la pantalla real de Tendido, y después la página va enseñando lo que hay dentro en el orden de una tarde: el cartel (calendario), lo que pasó (resultados), quién manda (escalafón) y lo que te llevas a casa (pasaporte).

**Por qué.** La app ya tiene una identidad fuerte, «Noche de luces», y la web tiene que parecer la misma casa, no una agencia hablando de una app. La tipografía de cartel lleva el peso, las fotos son de plazas de verdad y las capturas son de la app de verdad, con datos reales. Hay un solo gran momento de movimiento, la portada. Todo lo demás es sobrio y rápido, porque casi todo el mundo entra desde el móvil y desde Google buscando un resultado o un escalafón.

---

## 2. Tokens

### 2.1 Colores

Son los de la app. No se añade ningún color. Hay un solo acento dominante, el oro. La grana se reserva para la acción principal («Abrir Tendido») y para nada más, salvo el pañuelo del 404.

| Token | Hex | OKLCH | Uso |
|---|---|---|---|
| `--zaino` | `#12100E` | `oklch(17.5% 0.005 67.5)` | Fondo de página |
| `--superficie` | `#1C1916` | `oklch(21.6% 0.007 67.4)` | Tarjetas, filas de tabla, acordeón |
| `--superficie-alta` | `#29241F` | `oklch(26.4% 0.012 67.3)` | Chips, píldoras, parte alta del degradado de la tarjeta de la portada |
| `--linea` | `#342E28` | `oklch(30.6% 0.014 67.3)` | Filetes, bordes, separadores |
| `--marfil` | `#F4EEE3` | `oklch(95.1% 0.016 82.8)` | Texto principal |
| `--marfil-2` | `#F6F0E4` | `oklch(95.7% 0.017 84.6)` | Texto sobre grana y sobre foto |
| `--medio` | `#B9AF9F` | `oklch(75.8% 0.025 79.7)` | Texto secundario |
| `--tenue` | `#8A8072` | `oklch(60.5% 0.024 76.4)` | Estados inactivos, pies de foto pequeños (solo texto ≥ 18 px o informativo, ver contraste) |
| `--oro` | `#D8B160` | `oklch(77.9% 0.110 84.1)` | Acento: cifras, eyebrows, enlaces, foco |
| `--oro-foto` | `#DDB966` | `oklch(80.0% 0.110 86.4)` | Oro cuando va encima de una foto |
| `--grana` | `#C42B30` | `oklch(53.8% 0.189 24.9)` | Botón principal «Abrir Tendido» |
| `--grana-oscura` | `#7E171C` | `oklch(38.8% 0.137 24.3)` | Estado pulsado del botón grana |

Degradados con nombre (se usan tal cual):
- `--g-oro-texto`: `linear-gradient(180deg,#F1DDA8 0%,#D8B160 55%,#9C7A35 100%)`. Solo para la segunda línea del H1 («toro a toro.»), recortado al texto.
- `--g-marfil-texto`: `linear-gradient(180deg,#F6F0E4 0%,#CFC4B1 70%,#A89C88 100%)`. Para la marca «TENDIDO» dentro de la tarjeta.
- `--g-tarjeta`: `linear-gradient(150deg,#2A241E 0%,#16130F 58%,#100E0C 100%)`. Fondo de la tarjeta de la portada (sustituye al azul del original).

Contrastes comprobados (WCAG 2.x):

| Texto / fondo | Ratio | Válido para |
|---|---|---|
| marfil / zaino | 16,4 | todo |
| medio / zaino | 8,8 | todo |
| medio / superficie-alta | 7,1 | todo |
| oro / zaino | 9,4 | todo |
| oro / superficie | 8,7 | todo |
| marfil-2 / grana | 4,95 | AA en texto normal; el botón usa 15–16 px semibold |
| tenue / zaino | 4,9 | AA en texto normal; se usa para inactivos y pies |
| grana / zaino | 3,4 | **nunca como texto**; solo rellenos y bordes |

### 2.2 Tipografía

Se cargan con `next/font/google`, autoalojadas, con `display: 'swap'` y solo el subconjunto `latin` (incluye á, é, ñ, ü, ª, º, «, »).

```ts
import { Bodoni_Moda, Schibsted_Grotesk } from 'next/font/google'
export const bodoni = Bodoni_Moda({ subsets: ['latin'], style: ['normal','italic'], axes: ['opsz'], display: 'swap', variable: '--font-bodoni' })
export const schibsted = Schibsted_Grotesk({ subsets: ['latin'], display: 'swap', variable: '--font-schibsted' })
```

- **Bodoni Moda** (variable, con `font-optical-sizing: auto`): titulares, cifras grandes, nombres de plazas, ferias y toreros. Pesos 900 (H1 y cifras) y 700 (H2 y H3). Cursiva 700 solo en «toro a toro.» y en los nombres de ganadería.
- **Schibsted Grotesk** (variable): todo lo demás. Pesos 400, 500 y 600. Cifras de tabla con `font-variant-numeric: tabular-nums`.

Escala (de móvil a ordenador con `clamp`):

| Rol | Familia / peso | Tamaño | Interlínea | Tracking |
|---|---|---|---|---|
| Display (H1 portada) | Bodoni 900 | `clamp(46px, 8.2vw + 12px, 124px)` | 0.94 | -0.015em |
| H1 de páginas interiores | Bodoni 900 | `clamp(40px, 4.5vw + 22px, 88px)` | 0.98 | -0.01em |
| H2 de sección | Bodoni 700 | `clamp(36px, 3.6vw + 20px, 76px)` | 1.0 | -0.01em |
| H3 | Bodoni 700 | `clamp(26px, 1.4vw + 20px, 42px)` | 1.05 | 0 |
| Cifra grande | Bodoni 900 | `clamp(52px, 6vw + 16px, 112px)` | 0.9 | -0.01em |
| Nombre en lista grande (plazas) | Bodoni 700 | 32 px móvil / 52 px ordenador | 1.1 | 0 |
| Lead | Schibsted 400 | `clamp(17px, .4vw + 15px, 20px)` | 1.5 | 0 |
| Cuerpo | Schibsted 400 | 16 px | 1.6 | 0 |
| Pequeño / pie | Schibsted 400 | 13–14 px | 1.45 | 0 |
| Eyebrow | Schibsted 600, MAYÚSCULAS | 12 px | 1 | 0.16em |
| Botón | Schibsted 600 | 15 px móvil / 16 px ordenador | 1 | -0.01em |

Medida máxima de los párrafos: 46ch. El texto va alineado a la izquierda. Solo se centra en el paso 1 y el paso 3 de la portada (en móvil), en la llamada final y en el 404.

### 2.3 Espaciado, rejilla y radios

- Margen lateral (`--gutter`): 20 px en móvil y 56 px desde 1024 px. Contenedor máximo `--max`: 1240 px.
- Separación vertical entre secciones: 72 px arriba y 64–80 px abajo en móvil; 120–128 px en ordenador.
- Escala de 4 px: 4, 8, 12, 16, 20, 24, 28, 32, 40, 48, 56, 64, 72, 96, 120.
- Radios: 999 px en píldoras y botones · 16 px en insignias de cristal y filas destacadas · 22 px en marcos de foto (móvil) · 26 px en capturas del carrusel · 32 px en la tarjeta de la portada en móvil y 40 px en ordenador · 48 px en el bisel del iPhone y 41 px en su pantalla.

### 2.4 Sombras y materiales

- `--sombra-tarjeta`: `0 40px 100px -20px rgba(0,0,0,.9), 0 20px 40px -20px rgba(0,0,0,.8), inset 0 1px 0 rgba(216,177,96,.35), inset 0 0 0 1px rgba(216,177,96,.14)`
- `--sombra-movil`: `inset 0 0 0 2px #4A4137, inset 0 0 0 7px #000, 0 40px 80px -15px rgba(0,0,0,.9), 0 15px 25px -5px rgba(0,0,0,.7)`. El bisel es de bronce oscuro, no gris zinc.
- `--cristal`: fondo `linear-gradient(135deg, rgba(244,238,227,.12), rgba(244,238,227,.03))` · `backdrop-filter: blur(24px)` · `box-shadow: 0 0 0 1px rgba(244,238,227,.12), 0 25px 50px -12px rgba(0,0,0,.8), inset 0 1px 1px rgba(244,238,227,.2)`.
- `--brillo-grana` (botón principal): `0 10px 30px -8px rgba(196,43,48,.55), inset 0 1px 0 rgba(255,255,255,.18)`.
- Grano de película: el SVG `feTurbulence` del original, con opacidad 0.06 y `mix-blend-mode: overlay`. Solo en la portada y en la llamada final.
- «Tendidos» (sustituye a la rejilla del original): `repeating-radial-gradient(circle at 50% 118%, transparent 0 54px, rgba(244,238,227,.05) 54px 55px)` con máscara elíptica. Son las gradas de una plaza vistas desde el ruedo.

### 2.5 Movimiento

- Curvas: `expo.out` para entradas, `power3.inOut` para transformaciones de la tarjeta, `back.out(1.5)` solo para las insignias, y `cubic-bezier(.33,1,.68,1)` para el recorte de las fotos de las plazas.
- Duraciones fuera de la portada: 150 ms para pulsaciones, 250–300 ms para cambios de estado y 800 ms para el recorte de foto.
- Con `prefers-reduced-motion: reduce`: no hay pin ni scrub, ni autoplay, ni rotaciones 3D, ni desenfoques animados. Ver §7.4.

---

## 3. Mapa de páginas y secciones

### 3.1 Páginas

| Ruta | Qué es | Origen de los datos | Nº de páginas |
|---|---|---|---|
| `/` | Portada (presentación de la app) | copy de este documento + cifras de `datos.json` | 1 |
| `/escalafon` | Escalafón 2026 de matadores, novilleros y rejoneadores (Europa) | `festejos`, `plazas`, `toreros`, `tipoLidiador` | 1 |
| `/escalafon/2025` | El mismo escalafón, temporada 2025 | ídem | 1 |
| `/ferias` | Índice de ferias de 2026 y 2025 | `festejos[].feria` + `plazas` | 1 |
| `/ferias/[slug]` | Cada feria, con triunfadores y resultados toro a toro | ídem | 83 (ferias con 2 festejos o más) |
| `/glosario` | 114 términos taurinos | `glosario` | 1 |
| `/creditos` | Créditos y licencias de todas las fotos de la web | `fotos[]` de las elegidas | 1 |
| `not-found` | 404 | copy | — |

No hay páginas de toreros, ganaderías ni plazas en esta versión: serían cientos de páginas finas y muchas fotos no se pueden publicar. Eso se deja para una segunda fase.

**Cómo se generan los datos.** Se lee `datos.json` en tiempo de build (`fs.readFileSync` en un módulo `lib/datos.ts`, solo en el servidor). La lógica del escalafón y de los triunfadores **se porta tal cual** desde `composeApp/src/commonMain/kotlin/app/toros/datos/Repositorio.kt` (`escalafon`, `actuaciones`, `rolEn`, `enZona`, `festejosDeTemporada`) y desde `pantallas/Ferias.kt` (`triunfadores`), para que la web y la app den las mismas cifras. Reglas que he comprobado contra la app:
- Escalafón: se excluyen los festejos `festival` y `otro`. Zona Europa = plazas de España, Francia y Portugal. El rol de cada lidiador es el que tuvo en ese festejo. Orden: festejos, después orejas y después rabos, todo descendente. «A hombros» = actuaciones con 2 orejas o más (`puertaGrande = orejas >= 2`).
  - Comprobación 2026 (matadores): 1 Alejandro Talavante, 62 festejos, 76 orejas, 24 a hombros · 2 Roca Rey, 58, 116, 37 · 3 Borja Jiménez, 58, 87, 31. Coincide con la captura de la app.
- Triunfadores de feria: lidiadores con al menos 1 oreja, por orejas y después rabos (descendente), los 8 primeros. Si hay empate, se desempata por más salidas a hombros, después menos tardes y después orden alfabético (la app no fija desempate, así que la web lo fija para que sea estable).
- Slug de feria: `slugify(feria + ' ' + ciudad + ' ' + año)`, pero si el slug de la feria ya contiene el de la ciudad, se omite la ciudad. Ejemplos: `/ferias/san-isidro-madrid-2026`, `/ferias/feria-de-abril-sevilla-2026`, `/ferias/feria-de-agosto-malaga-2026`, `/ferias/feria-de-agosto-almeria-2026`, `/ferias/feria-de-albacete-2026`.
- Cifras de la portada (2.817 festejos, 385 toreros, 701 ganaderías, 817 plazas, 114 términos): se calculan con `length` de cada lista, no se escriben a mano. Formato `toLocaleString('es-ES')`; ojo, `es-ES` no pone punto en números de 4 cifras (2817), así que hay que formatear con una función propia que siempre lo ponga: **2.817**.
- «Datos actualizados el…»: `datos.generado` (ahora 2026-11-22) en formato «22 de noviembre de 2026».

### 3.2 Portada: orden de secciones

| # | Sección | Efecto / componente | Layout (para que no se repita) |
|---|---|---|---|
| 0 | Cabecera | GLASS BUTTON | barra |
| 1 | Portada cinemática | APPMOVIL (CinematicHero adaptado) | escena fijada, centrada |
| 2 | Así es Tendido | FOCUS RAIL | carrusel 3D centrado + texto a la izquierda |
| 3 | Las plazas | ANIMATED SLIDESHOW | foto a sangre a la derecha y lista tipográfica encima, a la izquierda |
| 4 | La temporada en números | tabla del escalafón (sin efecto) | dos columnas tipográficas: cifras en filete + tabla |
| 5 | El pasaporte del aficionado | sticky + IntersectionObserver | texto fijo a la izquierda y móviles a la derecha que pasan |
| 6 | Ferias de 2026 | tabla editorial | foto arriba a la derecha + tabla a todo el ancho |
| 7 | Avisos y tele | cristal sobre foto | foto grande + notificaciones encima, en cascada |
| 8 | Preguntas | `<details>` | una columna estrecha |
| 9 | Llamada final | FLOATING PATHS + SHINY BORDERS | centrado (momento puntual) |
| — | Pie | — | lista |
| — | Dock fijo (solo móvil) | GLASS DOCK | barra flotante |

---

### 3.3 Sección 0 · Cabecera

**Objetivo:** que «Abrir Tendido» esté siempre a mano y que Google vea los enlaces internos.

Móvil (< 1024):
```
┌──────────────────────────────────────┐
│ (◐) Tendido                [ Menú ]  │  64 px, transparente sobre la portada
└──────────────────────────────────────┘
```
- «Menú» es un botón de cristal (GLASS BUTTON, `size="sm"`). Abre una hoja desde arriba (pantalla completa, fondo zaino al 96 %, `backdrop-filter: blur(12px)`), con enlaces en Bodoni 700 de 40 px, uno debajo de otro: **Escalafón 2026 · Ferias · Glosario · Preguntas**. Debajo va el botón grana «Abrir Tendido» a todo el ancho y, al final, «Cerrar» (botón de texto, 44 px). Tecla Esc y toque fuera para cerrar, foco atrapado dentro y `aria-expanded`.
- En móvil no hay «Abrir» en la cabecera: ese papel lo hace el dock.

Ordenador (≥ 1024):
```
┌──────────────────────────────────────────────────────────────────────────────┐
│ (◐) Tendido                          Escalafón   Ferias   Glosario  (Abrir Tendido) │
└──────────────────────────────────────────────────────────────────────────────┘
```
- Logo: el SVG de `/home/claude/tendido-web/icono.svg` sin el `rect` de fondo, a 30 px, más «Tendido» en Bodoni 900 de 22 px.
- Enlaces en Schibsted 500, 15 px, color medio. En hover y en la página actual pasan a marfil, con un filete de oro de 1 px a 6 px debajo.
- «Abrir Tendido» es un botón de cristal (GLASS BUTTON) de 44 px. Es el único sitio en que la acción principal no va en grana, para no competir con el CTA del H1.
- Comportamiento: transparente mientras la portada está fijada. Al salir de ella pasa a fondo `rgba(18,16,14,.72)` con `backdrop-filter: blur(16px) saturate(1.2)` y un filete inferior de `--linea` (transición de 200 ms). En las páginas interiores empieza ya así.

**GLASS BUTTON:** el archivo de Fran no trae el CSS de `.glass-button-wrap` / `.glass-button` / `.glass-button-shadow`. Se usa este, que es el de la maqueta:
```css
.glass-button{background:linear-gradient(180deg,rgba(244,238,227,.14),rgba(244,238,227,.04));
  box-shadow:inset 0 1px 0 rgba(244,238,227,.25),inset 0 0 0 1px rgba(244,238,227,.12),0 6px 18px rgba(0,0,0,.35);
  backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);color:var(--marfil)}
.glass-button:hover{background:linear-gradient(180deg,rgba(244,238,227,.20),rgba(244,238,227,.07))}
.glass-button:active{transform:scale(.97);box-shadow:inset 0 1px 2px rgba(0,0,0,.4),inset 0 0 0 1px rgba(244,238,227,.10)}
.glass-button-shadow{display:none}
```
Además, el componente admite `asChild` (o una variante `<a>`), porque casi todos los usos son enlaces.

---

### 3.4 Sección 1 · Portada cinemática (CinematicHero adaptado)

**Objetivo:** en 3 segundos, decir qué es (app de toros), enseñar la app real y dar el botón. Esta sección es el único gran momento de movimiento de toda la web.

**Cambios respecto al original (obligatorios):**
1. Un solo `<h1>`, con dos `<span>` («Toda la temporada,» y «toro a toro.»). El original usa dos `h1`.
2. El H1 se ve **sin JavaScript y desde el primer pintado** (es el LCP). Nada de `.gsap-reveal { visibility:hidden }` en el H1 ni en el subtítulo. La entrada del titular se hace con CSS (`@keyframes`), partiendo de `opacity: 1` con desenfoque y desplazamiento, nunca de opacidad 0 (ver §7.1).
3. **No se usa `pin` de ScrollTrigger.** Se usa un envoltorio alto con un escenario `position: sticky; top: 0; height: 100svh` y ScrollTrigger solo con `scrub`. Así la altura existe desde el HTML del servidor y no hay salto de maquetación al hidratar (CLS 0). La altura del envoltorio es `calc(100svh + 1500px)` en móvil y `calc(100vh + 3600px)` en ordenador.
4. Tarjeta: `--g-tarjeta` + `--sombra-tarjeta` + un filete interior de oro (`inset 14px`, `1px solid rgba(216,177,96,.22)`, mismo radio) + la foto de la Maestranza (§5, F1) al 16 % de opacidad, con máscara radial y `saturate(.7)`, cargada en diferido. El brillo que sigue al ratón (`card-sheen`) se mantiene, pero en marfil al 7 %.
5. La tarjeta no anima `width`/`height`/`borderRadius` (provoca recálculo de maquetación). Tiene siempre el tamaño de la pantalla y se anima `clip-path: inset(Y X round R)`: en ordenador va de `inset(7.5vh 7.5vw round 40px)` a `inset(0 0 round 0px)`, y en móvil de `inset(12px 4vw round 32px)` a `inset(0 0 round 0px)`.
6. Dentro del iPhone, la captura real `hoy.png` (§5) con `object-fit: cover; object-position: top`, sin los widgets de ejemplo, sin el anillo de progreso y sin el punto verde de la isla.
7. Las insignias de cristal no llevan emojis. Sus contenidos están en el copy, abajo.
8. Sin la rejilla: en su lugar van los «tendidos» (§2.4).
9. Textos en español (copy final abajo). Los botones de tienda del original **no** van aquí; van en la llamada final (sección 9).

**Móvil · paso 1 (al cargar)**, 390 × 844:
```
┌──────────────────────────────────────┐
│ (◐) Tendido                  [Menú]  │
│                                      │
│   APP DE TOROS · TEMPORADAS 2025 Y 2026  ← eyebrow oro, centrado
│                                      │
│            Toda la                   │  ← Bodoni 900, 46–48 px, marfil
│          temporada,                  │
│         toro a toro.                 │  ← Bodoni 700 cursiva, degradado oro
│                                      │
│   Carteles, resultados, escalafón y  │  ← lead, medio
│   tu pasaporte de aficionado, en el  │
│   móvil.                             │
│                                      │
│        ( Abrir Tendido ↗ )           │  ← grana, 48 px
│      ( Ver el escalafón 2026 )       │  ← cristal, 48 px
│                                      │
│            Baja y ábrela             │  ← 13 px, tenue
│ ╭──────────────────────────────────╮ │  ← la tarjeta asoma ~200 px
│ │ ╭──────────────────────────────╮ │ │
└──────────────────────────────────────┘
```

**Móvil · paso 3 (tarjeta abierta)**:
```
┌──────────────────────────────────────┐
│ ╭──────────────────────────────────╮ │  ← filete de oro interior
│ │           TENDIDO                │ │  ← Bodoni 900, 56 px, degradado marfil
│ │         APP DE TOROS             │ │  ← 11 px, oro, tracking .2em
│ │        ┌──────────┐              │ │
│ │ [② Borja Jiménez · 2 orejas]     │ │  ← insignia de cristal, sobre el lateral del móvil
│ │        │  captura │              │ │
│ │        │  «Hoy»   │              │ │  ← iPhone 280×580 escalado a 0,72
│ │        │          │              │ │
│ │        └──[◎ Distinción: Puerta grande]  ← insignia
│ │                                  │ │
│ │      El cartel, el resultado     │ │  ← Bodoni 700, 26 px, centrado
│ │         y tu pasaporte.          │ │
│ ╰──────────────────────────────────╯ │
│ [(◐) Tendido · Sin descargar nada (Abrir Tendido)] ← dock (aparece aquí)
└──────────────────────────────────────┘
```

**Ordenador · paso 1**, 1440 × 900:
```
┌───────────────────────────────────────────────────────────────────────────────┐
│ (◐) Tendido                               Escalafón  Ferias  Glosario (Abrir Tendido)│
│                                                                               │
│                    APP DE TOROS · TEMPORADAS 2025 Y 2026                      │
│              Toda la temporada,                                               │  ← 124 px
│                     toro a toro.                                              │  ← cursiva oro
│              Carteles, resultados, escalafón y tu                             │
│              pasaporte de aficionado, en el móvil.                            │
│              ( Abrir Tendido ↗ )  ( Ver el escalafón 2026 )                   │
│                               Baja y ábrela                                   │
│       ╭───────────────────────────────────────────────────────────╮          │  ← tarjeta 85vw, asoma 180 px
└───────────────────────────────────────────────────────────────────────────────┘
```

**Ordenador · paso 3**:
```
┌───────────────────────────────────────────────────────────────────────────────┐
│╭─────────────────────────────────────────────────────────────────────────────╮│
││  El cartel, el            [② Borja Jiménez…]                                 ││
││  resultado y tu               ┌────────┐                                     ││
││  pasaporte.                   │ captura│                 TENDIDO             ││  ← 92 px, a la derecha
││  Calendario de festejos…      │  «Hoy» │                APP DE TOROS         ││
││  2.817   385   817            │        │                                     ││  ← cifras Bodoni 34 oro
││  festejos toreros plazas      └────────┘[◎ Distinción…]                      ││
│╰─────────────────────────────────────────────────────────────────────────────╯│
└───────────────────────────────────────────────────────────────────────────────┘
```
Rejilla interior de 3 columnas (`1fr 1.05fr 1fr`, hueco de 32 px, máximo 1320 px). El texto va a la izquierda, el móvil en el centro y la marca a la derecha. En el paso final (solo en ordenador) aparece la llamada:
```
│                     Tu próxima tarde ya tiene cartel.                         │  ← Bodoni 700, 72 px
│        Ábrela en el navegador: funciona en el móvil y en el ordenador.        │
│                 ( Abrir Tendido ↗ )   ( Ver el escalafón 2026 )               │
```

**Copy final de la sección 1:**
- Eyebrow: **APP DE TOROS · TEMPORADAS 2025 Y 2026**
- H1: **Toda la temporada, / toro a toro.**
- Subtítulo: **Carteles, resultados, escalafón y tu pasaporte de aficionado, en el móvil.**
- Botón principal (grana): **Abrir Tendido** + flecha ↗ → `NEXT_PUBLIC_APP_URL` (por defecto `https://tendido-silk.vercel.app`)
- Botón secundario (cristal): **Ver el escalafón 2026** → `/escalafon`
- Pista de desplazamiento: **Baja y ábrela** (se oculta en cuanto empieza el scroll)
- Marca de la tarjeta: **TENDIDO** / **APP DE TOROS**
- Titular de la tarjeta: **El cartel, el resultado y tu pasaporte.**
- Texto de la tarjeta (solo en ordenador): **Calendario de festejos, resultados toro a toro y fichas de {385} toreros, {701} ganaderías y {817} plazas de España, Francia, Portugal y América.**
- Mini cifras (solo en ordenador): **{2.817} festejos · {385} toreros · {817} plazas**
- Insignia 1: círculo con un **2** en Bodoni 900 oro · **Borja Jiménez · 2 orejas** / **Sevilla, Feria de Abril**. Es un dato real: festejo del 20 de abril de 2026 en la Maestranza, el mismo que se ve en la pantalla «Hoy» de la captura.
- Insignia 2: la miniatura de la medalla real `logros/puerta-grande/miniatura.webp` (40 px, recorte circular) · **Distinción: Puerta grande** / **En tu pasaporte · +200 puntos**
- Llamada final del paso (solo en ordenador): H2 **Tu próxima tarde ya tiene cartel.** · texto **Ábrela en el navegador: funciona en el móvil y en el ordenador.** · los mismos dos botones.
- Texto alternativo de la captura: «Pantalla Hoy de Tendido: la semana del 20 al 26 de abril de 2026, con el resultado de la Feria de Abril en Sevilla».
- Las insignias llevan `aria-hidden="true"`: repiten lo que ya dice la captura y solo ilustran.

Coreografía detallada: §4.

---

### 3.5 Sección 2 · Así es Tendido (FOCUS RAIL)

**Objetivo:** enseñar la app de verdad, pantalla a pantalla, con el dedo.

Móvil:
```
┌──────────────────────────────────────┐
│ ASÍ ES TENDIDO                       │
│ La tarde entera, en                  │  ← H2, a la izquierda
│ ocho pantallas.                      │
│ Son capturas de la app, con datos    │
│ reales de la temporada 2026.         │
│ Desliza para pasar.                  │
│                                      │
│   ▒▒▌ ┌────────────┐ ▐▒▒             │  ← laterales al 75 %, desenfoque 3 px, rotateY ±20°
│   ▒▒▌ │  captura   │ ▐▒▒             │  ← central 204×446, filete de oro
│   ▒▒▌ │  central   │ ▐▒▒             │
│   ▒▒▌ └────────────┘ ▐▒▒             │
│                                      │
│ RESULTADOS                           │  ← meta, oro
│ Toro a toro                          │  ← H3
│ Qué cortó cada torero en cada toro,  │
│ con la ganadería y la reseña…        │
│ ( ‹  3 / 8  › )   Verlo en Tendido ↗ │
│            ・・━・・・・・              │  ← puntos (solo móvil)
└──────────────────────────────────────┘
```
Ordenador:
```
┌───────────────────────────────────────────────────────────────────────────────┐
│  ASÍ ES TENDIDO                                                               │
│  La tarde entera, en ocho pantallas.                                          │
│  Son capturas de la app, con datos reales de la temporada 2026. Desliza…      │
│                                                                               │
│   ░░    ▒▒▌   ┌─────────┐   ▐▒▒    ░░        ← 5 visibles: ±2 al 30 % y desenfoque 8 px
│   ░░    ▒▒▌   │ 246×538 │   ▐▒▒    ░░
│   ░░    ▒▒▌   └─────────┘   ▐▒▒    ░░
│                                                                               │
│  RESULTADOS                                         ( ‹ 3 / 8 › ) Verlo en Tendido ↗ │
│  Toro a toro                                                                  │
│  Qué cortó cada torero…                                                       │
└───────────────────────────────────────────────────────────────────────────────┘
```
**Adaptación del componente:**
- `framer-motion` se cambia por `motion/react` con `LazyMotion` + `domMax` (hace falta para el arrastre). Un solo paquete de animación en toda la web.
- Fondo `bg-neutral-950` → `--zaino`. Ambiente: la captura activa **en versión miniatura** (`/capturas/mini/<nombre>.webp`, 48 × 105 px, generada en build) escalada a toda la sección con `blur(60px) saturate(1.6)` al 28 %. No se desenfoca la imagen grande.
- Tarjetas: `aspect-ratio: 412/900`, 204 px de ancho en móvil (desplazamiento de 176 px) y 246 px en ordenador (desplazamiento de 300 px). Radio de 26 px. La central lleva `box-shadow: 0 0 0 1px rgba(216,177,96,.5), 0 40px 80px -20px rgba(0,0,0,.95), 0 0 60px -10px rgba(216,177,96,.25)`.
- Visibles: `[-1,0,1]` en móvil y `[-2,-1,0,1,2]` en ordenador.
- Laterales: blur de 3 px y brillo 0,6 (±1); blur de 8 px, brillo 0,5 y opacidad 0,3 (±2).
- **Rueda:** se elimina la lectura de `deltaY`. Solo se cambia de pantalla con `deltaX` (trackpad horizontal), para no secuestrar el scroll vertical de la página.
- Meta en oro (no esmeralda). El botón «Explore» se cambia por un enlace de texto oro **Verlo en Tendido ↗** a la web app. Los chevrons son de lucide (tienen función, no son decoración).
- `initialIndex = 2` (empieza en «Toro a toro», la más espectacular). `loop = true`, `autoPlay = false`.
- Accesibilidad: `role="region"`, `aria-roledescription="carrusel"`, `aria-label="Pantallas de Tendido"`. Cada tarjeta es `role="group"` con `aria-label="3 de 8: Toro a toro"`. El bloque del título lleva `aria-live="polite"`. Flechas del teclado cuando el carrusel tiene el foco (anillo de oro visible).
- Puntos (solo en móvil): 6 × 6 px en `--linea`; el activo mide 22 × 6 en oro. Son botones de 44 px de área táctil (el punto se dibuja dentro).

**Copy final (8 pantallas, en este orden):**

| # | Captura | Meta | Título | Descripción | Alt de la imagen |
|---|---|---|---|---|---|
| 1 | `hoy` | PORTADA | Lo que viene esta semana | Los festejos de la semana, día a día, y lo mejor de las últimas tardes. | Pantalla Hoy con la semana de la Feria de Abril |
| 2 | `calendario` | CALENDARIO | Carteles con fecha y hora | {1.302} festejos en 2026, cada uno con su cartel: plaza, hora, terna y ganadería. | Calendario con los próximos carteles |
| 3 | `festejo` | RESULTADOS | Toro a toro | Qué cortó cada torero en cada toro, con la ganadería y la reseña de la tarde. | Resultado de la 3ª de la Feria de Abril en la Maestranza |
| 4 | `escalafon` | ESCALAFÓN | Quién manda en la temporada | Matadores, novilleros, rejoneadores y ganaderías, por tardes, orejas y salidas a hombros. | Escalafón de matadores 2026 con el podio |
| 5 | `torero` | FICHAS | Roca Rey, en números | Toreros, ganaderías y plazas con fotos, temporada y trayectoria. | Ficha de Roca Rey con su temporada 2026 |
| 6 | `liga` | COMPETICIONES | La Liga Nacional de Novilladas | Sus cinco circuitos, la Copa Chenel y el Ciclo de Novilladas sin Picadores de Andalucía. | Pantalla de la Liga Nacional de Novilladas con el mapa de circuitos |
| 7 | `mapa` | MAPA | Las plazas, en el mapa | Dónde se torea, plaza a plaza, y qué tardes ha dado cada una. | Mapa de plazas de España con sus tardes |
| 8 | `glosario` | GLOSARIO | {114} palabras de la plaza | Del albero al volapié, explicadas sin rodeos. | Glosario taurino de Tendido |

- Eyebrow: **ASÍ ES TENDIDO** · H2: **La tarde entera, en ocho pantallas.** · Lead: **Son capturas de la app, con datos reales de la temporada 2026. Desliza para pasar.** (en ordenador: «…Arrastra o usa las flechas.»)

---

### 3.6 Sección 3 · Las plazas (ANIMATED SLIDESHOW)

**Objetivo:** fotos reales y bonitas, y dar a entender que hay fichas de todas las plazas.

Móvil:
```
┌──────────────────────────────────────┐
│ LAS PLAZAS                           │
│ 817 plazas, de                       │  ← H2
│ Sevilla a Lima.                      │
│ Cada una con su ficha: fotos,        │
│ categoría, las tardes de la          │
│ temporada y su sello para tu         │
│ pasaporte.                           │
│ ╭──────────────────────────────────╮ │
│ │                                  │ │  ← foto 4:5, radio 22, recorte de arriba abajo
│ │             FOTO                 │ │
│ │ Real Maestranza… · Sevilla       │ │  ← pie sobre degradado
│ │ Foto: cesar.ruiz · CC BY-SA 3.0  │ │
│ ╰──────────────────────────────────╯ │
│ Sevilla           Real Maestranza·1ª │  ← fila activa: marfil + filete de oro de 2 px que se llena (autoplay)
│ ──────────────────────────────────── │
│ Madrid                 Las Ventas·1ª │  ← inactivas en tenue
│ Pamplona                  Plaza de 1ª│
│ Valencia                  Plaza de 1ª│
│ Zaragoza        La Misericordia · 1ª │
│ El Puerto                 Plaza de 2ª│
│ Ver las 817 plazas en el mapa ↗      │
└──────────────────────────────────────┘
```
Ordenador (sección de 940 px de alto):
```
┌───────────────────────────────────────────────────────────────────────────────┐
│  LAS PLAZAS                       ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
│  817 plazas, de                   ░░  FOTO A SANGRE A LA DERECHA         ░░░ │  ← 62vw, máx. 900 px
│  Sevilla a Lima.                  ░░  (degradado zaino desde la izquierda) ░ │
│  Cada una con su ficha…           ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
│                                   ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
│  01  Sevilla                      ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │  ← Bodoni 52, efecto de letras que suben
│  02  Madrid                       ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
│  03  Pamplona                     ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
│  04  Valencia                     ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
│  05  Zaragoza                     ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
│  06  El Puerto                    ░░░░░░░░░░░░░░░░░░░░ Real Maestranza · Sevilla │
│  Ver las 817 plazas en el mapa ↗  ░░░░░░░░░░░░░░░░░░░░ Foto: cesar.ruiz · CC BY-SA 3.0 │
└───────────────────────────────────────────────────────────────────────────────┘
```
**Adaptación del componente:**
- Cada nombre es un `<button>` con `aria-pressed` y `aria-controls` apuntando a la figura. El efecto `TextStaggerHover` se mantiene en ordenador. La copia «apagada» va en `--tenue` (no con `opacity: .2`: así cumple contraste) y la encendida en marfil.
- Se activa con `onMouseEnter`, `onFocus` y `onClick` (el original solo usa `mouseEnter`; en móvil hace falta el toque).
- Recorte de la foto: `clip-path` de arriba abajo, 800 ms, `cubic-bezier(.33,1,.68,1)`, como el original. Las fotos que no están activas se cargan en diferido después de la primera.
- Autoplay solo en móvil: cambia cada 5 s mientras la sección está a la vista (IntersectionObserver al 50 %). Se para para siempre al primer toque. El filete de oro de la fila activa se llena en 5 s como indicador. Sin autoplay si hay reduced-motion.
- La figura es un `<figure>` con un `<figcaption>` que incluye autor y licencia, enlazados (el autor a la página del archivo en Commons y la licencia a su texto).
- `next/image` con `sizes="(min-width:1024px) 62vw, calc(100vw - 40px)"`. Las fotos originales miden 900 px de ancho: no se amplían más allá de 900 px CSS en ordenador (`max-width: 900px`), y el degradado de la izquierda tapa la unión.

**Copy final:**
- Eyebrow: **LAS PLAZAS** · H2: **817 plazas, de Sevilla a Lima.** (el 817 sale de `plazas.length`) · Lead: **Cada una con su ficha: fotos, categoría, las tardes de la temporada y su sello para tu pasaporte.**
- Filas (nombre · detalle en móvil): **Sevilla** · Real Maestranza · 1ª | **Madrid** · Las Ventas · 1ª | **Pamplona** · Plaza de 1ª | **Valencia** · Plaza de 1ª | **Zaragoza** · La Misericordia · 1ª | **El Puerto** · Plaza de 2ª
- Pies: ver la tabla de fotos (§5.3).
- Enlace: **Ver las 817 plazas en el mapa ↗** → web app.

---

### 3.7 Sección 4 · La temporada en números

**Objetivo:** demostrar que hay datos de verdad y llevar tráfico a `/escalafon` (la página SEO con más búsquedas).

Móvil:
```
┌──────────────────────────────────────┐
│ LA TEMPORADA EN NÚMEROS              │
│ Todo lo que pasó,                    │
│ contado.                             │
│ Cada festejo de 2025 y 2026 en       │
│ España, Francia, Portugal y América: │
│ quién toreó, con qué ganadería y qué │
│ cortó cada uno.                      │
│ ──────────────────────────────────── │
│ 2.817                       festejos │  ← cifra Bodoni 900 oro 56 px; etiqueta a la derecha, medio
│ ──────────────────────────────────── │
│ 385                          toreros │
│ ──────────────────────────────────── │
│ 701                       ganaderías │
│ ──────────────────────────────────── │
│ 817                           plazas │
│ ──────────────────────────────────── │
│                                      │
│ ESCALAFÓN 2026 · EUROPA              │
│ [Matadores] Novilleros  Rejoneadores │  ← pestañas (chips)
│ 1  (foto) Alejandro Talavante  62  76│  ← Puesto · Torero · Fest. · Orejas
│          24 a hombros                │
│ 2  (foto) Roca Rey             58 116│
│ 3  (foto) Borja Jiménez        58  87│
│ 4  (DM)   David de Miranda     52 112│
│ 5  (foto) Morante de la Puebla 52  45│
│ Ver el escalafón completo ↗          │
└──────────────────────────────────────┘
```
Ordenador:
```
┌───────────────────────────────────────────────────────────────────────────────┐
│ LA TEMPORADA EN NÚMEROS                                                       │
│ Todo lo que pasó, contado.            Cada festejo de 2025 y 2026…            │
│                                                                               │
│ 2.817  festejos   ─────────────     ESCALAFÓN 2026 · EUROPA                   │
│ 385    toreros    ─────────────     [Matadores] Novilleros Rejoneadores       │
│ 701    ganaderías ─────────────     Puesto  Torero               Fest. Orejas Rabos A hombros │
│ 817    plazas     ─────────────     1       Alejandro Talavante   62    76     0     24   │
│                                     2       Roca Rey              58   116     6     37   │
│                                     …                                         │
│                                     Ver el escalafón completo ↗               │
└───────────────────────────────────────────────────────────────────────────────┘
```
Columna izquierda de 5/12 y derecha de 7/12. Las cifras de la izquierda van en Bodoni 900 a 112 px, en una lista con filete de 1 px `--linea`: parece la relación de un cartel, **no** una rejilla de tarjetas. Las cifras se renderizan ya con su valor final (no hay contador animado: el único gran movimiento es la portada).

- Tabla: HTML `<table>` real, con `<caption class="sr-only">Escalafón de matadores 2026 en plazas de Europa</caption>`. Las tres pestañas son `role="tablist"` y las tres tablas se renderizan en el servidor (cambiar de pestaña solo muestra u oculta). Filas de 56 px con fondo `--superficie` alterno. El número de puesto va en Bodoni 900 oro y las cifras con `tabular-nums`. Debajo del nombre, una barra de orejas de 3 px (oro) proporcional al máximo, como en la app.
- Avatar de 32 px: la primera foto **libre** del torero (§5.2). Si no hay, sus iniciales en Bodoni sobre `--superficie-alta` con borde de oro, como hace la app.
- Copy: eyebrow **LA TEMPORADA EN NÚMEROS** · H2 **Todo lo que pasó, contado.** · Lead **Cada festejo de 2025 y 2026 en España, Francia, Portugal y América: quién toreó, con qué ganadería y qué cortó cada uno.** · Etiqueta de tabla **ESCALAFÓN 2026 · EUROPA** · Pestañas **Matadores / Novilleros / Rejoneadores** · Columnas **Puesto · Torero · Festejos · Orejas · Rabos · A hombros** (en móvil: **Fest.** y **Orejas**, con «24 a hombros · 0 rabos» en pequeño bajo el nombre) · Enlace **Ver el escalafón completo ↗** → `/escalafon`.

---

### 3.8 Sección 5 · El pasaporte del aficionado

**Objetivo:** la función más propia de Tendido. Que den ganas de crear cuenta.

Móvil:
```
┌──────────────────────────────────────┐
│ EL PASAPORTE DEL AFICIONADO          │
│ Las tardes que                       │
│ viviste, selladas.                   │
│ Marca «Yo estuve» en cada corrida a  │
│ la que vas y tu pasaporte se llena   │
│ de sellos: uno por plaza, con su     │
│ fecha.                               │
│        ┌──────────┐                  │
│        │ captura  │                  │  ← iPhone 280×580 a escala 0,86, inclinado -4°
│        │pasaporte │       ◎          │  ← medalla real (miniatura 512) de 120 px, encima
│        │          │    (gira en 3D)  │     a la derecha, rotateY lento en CSS
│        └──────────┘                  │
│ 01  Un sello por plaza               │  ← lista numerada con filete
│     La Maestranza, Las Ventas…       │
│ 02  Medallas que se ganan en la plaza│
│ 03  Tus entradas, en el tarjetero    │
│ 04  Para Instagram y WhatsApp        │
│ ( Empezar mi pasaporte ↗ )           │  ← cristal (no grana: la grana es «Abrir Tendido»)
│ Entra con Google o con tu correo.    │
└──────────────────────────────────────┘
```
Ordenador (escena de unos 3 × 100vh):
```
┌───────────────────────────────────────────────────────────────────────────────┐
│ EL PASAPORTE DEL AFICIONADO                     │                             │
│ Las tardes que viviste, selladas.   (sticky)    │      ┌────────┐             │
│ Marca «Yo estuve» en cada corrida…              │      │pasaporte│  ← paso 01 │
│                                                 │      └────────┘             │
│ 01  Un sello por plaza            ← activo (marfil + filete de oro)          │
│ 02  Medallas que se ganan en la plaza  ← tenue  │      ┌────────┐             │
│ 03  Tus entradas, en el tarjetero               │      │ logro  │  ← paso 02  │
│ 04  Para Instagram y WhatsApp                   │      └────────┘             │
│ ( Empezar mi pasaporte ↗ )                      │      … tarjetero, tarjetas  │
└───────────────────────────────────────────────────────────────────────────────┘
```
- Columna izquierda de 5/12, `position: sticky; top: 120px`. Columna derecha de 7/12 con 4 móviles (iPhone de la portada, sin rotación, a escala 0,9) separados por 28vh. Cada móvil, al pasar por el centro de la pantalla (IntersectionObserver con `rootMargin: -45% 0 -45% 0`), activa su paso de la izquierda: el número pasa a oro, el título a marfil y la descripción se despliega (`grid-template-rows: 0fr → 1fr`, 300 ms). No hay GSAP.
- Móvil: un solo móvil (la captura del pasaporte) y la medalla real superpuesta, con un `@keyframes` de `rotateY` de 0 a 360° en 9 s lineal (detenido con reduced-motion y fuera de pantalla). Los cuatro pasos van siempre desplegados.

**Copy final:**
- Eyebrow **EL PASAPORTE DEL AFICIONADO** · H2 **Las tardes que viviste, selladas.** · Lead **Marca «Yo estuve» en cada corrida a la que vas y tu pasaporte se llena de sellos: uno por plaza, con su fecha.**
- 01 **Un sello por plaza.** La Maestranza, Las Ventas, La Misericordia… Cada plaza tiene el suyo, y el día que vas se queda en tu pasaporte. (captura `pasaporte`)
- 02 **Medallas que se ganan en la plaza.** Doce distinciones, de tu primera tarde a la Puerta Grande. Se giran con el dedo, en 3D. (captura `logro`)
- 03 **Tus entradas, en el tarjetero.** Guarda la entrada de cada tarde, con tendido, fila y asiento, y ponle nota a la corrida. (captura `tarjetero`)
- 04 **Para Instagram y WhatsApp.** Tu temporada en una tarjeta lista para historias y estados. (captura `tarjetas`)
- Botón (cristal): **Empezar mi pasaporte ↗** → web app · nota debajo, en 13 px y medio: **Entra con Google o con tu correo.**
- Alt: «Pasaporte de Tendido con sellos de Jaén, Zaragoza y Melilla» · «Distinción Puerta grande conseguida» · «Tarjetero con las entradas de la temporada» · «Tarjeta “Mi temporada” para compartir».

---

### 3.9 Sección 6 · Ferias de 2026

**Objetivo:** entrada a las 83 páginas de ferias, que son el contenido que más se busca en Google tras cada feria.

Móvil:
```
┌──────────────────────────────────────┐
│ ╭──────────────────────────────────╮ │  ← foto F8 16:10 a todo el ancho (radio 22)
│ │  Gómez del Pilar a portagayola   │ │
│ ╰──────────────────────────────────╯ │
│ FERIAS DE 2026                       │
│ Cada feria, con sus                  │
│ triunfadores.                        │
│ Los resultados de todas las tardes,  │
│ toro a toro, de Valencia a Lima.     │
│ ──────────────────────────────────── │
│ 8 may – 7 jun                        │  ← 13 px, oro
│ San Isidro                        ↗  │  ← Bodoni 700, 28 px
│ Las Ventas, Madrid · 27 festejos     │
│ Más orejas: Alejandro Talavante,     │
│ Diego Ventura y Román · 3            │
│ ──────────────────────────────────── │
│ 5 – 26 abr · Feria de Abril …        │
│ … (8 filas)                          │
│ Ver las 42 ferias de 2026 ↗          │
└──────────────────────────────────────┘
```
Ordenador:
```
┌───────────────────────────────────────────────────────────────────────────────┐
│ FERIAS DE 2026                                     ╭──────────────────────╮   │
│ Cada feria, con sus triunfadores.                  │   FOTO F8 (560×350)  │   │
│ Los resultados de todas las tardes, toro a toro…   ╰──────────────────────╯   │
│ ─────────────────────────────────────────────────────────────────────────────  │
│ FECHAS          FERIA                      PLAZA               FESTEJOS  MÁS OREJAS             │
│ 8 may – 7 jun   San Isidro                 Las Ventas, Madrid     27     A. Talavante, D. Ventura y Román · 3  ↗ │
│ 5 – 26 abr      Feria de Abril             Real Maestranza, Sevilla 16   David de Miranda y Roca Rey · 4     ↗ │
│ …                                                                             │
└───────────────────────────────────────────────────────────────────────────────┘
```
- Filas: las 8 ferias de 2026 con más festejos, ordenadas por festejos (descendente). Datos de hoy: San Isidro (27), Feria de Abril (16), San Fermín (10), Feria de Albacete (10), Fallas (9), Feria de Agosto de Málaga (9), Feria de Santiago de Santander (8) y Feria de Otoño (8). Toda la fila es un enlace a `/ferias/[slug]`; en hover el fondo pasa a `--superficie` y la flecha se desplaza 2 px.
- «Más orejas»: los empatados en el máximo; si son más de 3, se escriben los 2 primeros + «y N más».
- Fechas en formato corto español («8 may – 7 jun», «5 – 26 abr»).
- Copy: eyebrow **FERIAS DE 2026** · H2 **Cada feria, con sus triunfadores.** · Lead **Los resultados de todas las tardes, toro a toro, de Valencia a Lima.** · Cabeceras **Fechas · Feria · Plaza · Festejos · Más orejas** · Enlace **Ver las {42} ferias de 2026 ↗** → `/ferias`. Pie de la foto: **Gómez del Pilar, a portagayola en Las Ventas. Foto: C. Quijano Garrido · CC BY-SA 4.0**.

---

### 3.10 Sección 7 · Avisos y tele

**Objetivo:** las notificaciones son lo que hace volver a la app. Además, «dónde ver los toros en la tele» es una búsqueda frecuente.

Móvil:
```
┌──────────────────────────────────────┐
│ ╭──────────────────────────────────╮ │
│ │            FOTO F7 4:3           │ │  ← Talavante en Córdoba
│ │                                  │ │
│ ╰──[Tu torero torea hoy …]─────────╯ │  ← las notificaciones montan 80 px sobre la foto
│    [Resultado · … corta 2 orejas]    │
│    [Cartel nuevo · …]                │
│ AVISOS                               │
│ Que no se te pase                    │
│ ninguna tarde.                       │
│ Tú eliges qué avisos quieres…        │
│ ──────────────────────────────────── │
│ Y SI NO PUEDES IR                    │
│ Dónde verla en la tele               │  ← H3
│ Telemadrid · Canal Sur · CMM · À Punt│  ← lista en Bodoni 700 22 px, en línea, con «·»
│ · Canal Extremadura · OneToro TV ·   │
│ +TOrOs                               │
└──────────────────────────────────────┘
```
Ordenador:
```
┌───────────────────────────────────────────────────────────────────────────────┐
│ ╭────────────────────────────────────╮      AVISOS                            │
│ │                                    │      Que no se te pase ninguna tarde.  │
│ │         FOTO F7 (~720×480)  [Tu torero torea hoy ……………]   ← cristal, en cascada │
│ │                                [Resultado ……………]          desplazadas 40 px │
│ │                                    [Cartel nuevo ……………]                   │
│ ╰────────────────────────────────────╯      Tú eliges qué avisos quieres…     │
│ Y SI NO PUEDES IR · Dónde verla en la tele                                    │
│ Telemadrid   Canal Sur   CMM   À Punt   Canal Extremadura   OneToro TV   +TOrOs │
└───────────────────────────────────────────────────────────────────────────────┘
```
- Notificaciones: cristal (`--cristal`), radio 16, 12 px de relleno, ancho de 320 px (móvil `calc(100% - 40px)`). Cabecera de cada una: el logo de Tendido a 18 px + «Tendido · ahora» (12 px, medio) + título (14 px, 600, marfil) + texto (13 px, medio). Entrada: una sola vez al entrar en pantalla, con escalonado de 120 ms (`opacity` y `translateY(16px)`, 400 ms). Con reduced-motion, estáticas.
- Lista de canales: en ordenador, una fila con separación de 32 px, Bodoni 700 a 24 px en marfil y debajo, en 12 px tenue, el tipo y el ámbito («En abierto · Comunidad de Madrid»). Cada canal enlaza a su `url` de `datos.json` (`rel="noopener"`, nueva pestaña).

**Copy final:**
- Eyebrow **AVISOS** · H2 **Que no se te pase ninguna tarde.** · Lead **Tú eliges qué avisos quieres: cuando tu torero torea, el resultado al terminar, los carteles nuevos, las corridas cerca de ti y las ferias que sigues. Al tocar el aviso, Tendido se abre justo en esa pantalla.**
- Notificación 1: **Tu torero torea hoy** — «Alejandro Talavante torea hoy en Ciudad Lerdo. A las 18:30.»
- Notificación 2: **Resultado** — «Alejandro Talavante corta 2 orejas en Ciudad Lerdo. Oreja y oreja.»
- Notificación 3: **Cartel nuevo** — «Se anuncia un cartel con Roca Rey en la Maestranza.»
  (Las dos primeras son los avisos de ejemplo que trae la propia app en «Probar este aviso». La tercera es ilustrativa y lo dice el pie: «Avisos de ejemplo».)
- Bloque de tele: eyebrow **Y SI NO PUEDES IR** · H3 **Dónde verla en la tele** · texto **Las grandes ferias se retransmiten en abierto por las televisiones autonómicas y, casi todas, en las plataformas de pago especializadas.** (es el texto de la app) · lista: los 7 `canales` de `datos.json`.
- Pie de la foto: **Alejandro Talavante en la plaza de Los Califas, Córdoba. Foto: David Molina · CC BY 2.0**.

---

### 3.11 Sección 8 · Preguntas

**Objetivo:** responder dudas reales y aportar texto indexable (FAQPage).

```
Móvil y ordenador (una sola columna, máximo 760 px, a la izquierda del contenedor):
PREGUNTAS
Lo que suele preguntarse.
┌ ¿Qué es Tendido?                                        + ┐
├ ¿Qué temporadas y países tiene?                         + ┤
├ ¿Hace falta cuenta?                                     + ┤
├ ¿Qué es el pasaporte del aficionado?                    + ┤
├ ¿Qué avisos puedo recibir?                              + ┤
├ ¿Dónde puedo ver los toros por la tele?                 + ┤
└ ¿Está en Google Play o en la App Store?                 + ┘
```
- `<details>`/`<summary>` nativos. Filete inferior `--linea`. Pregunta en Bodoni 700, 22 px móvil / 26 px ordenador. El «+» es un signo de 1,5 px dibujado con CSS, que gira 45° al abrir. Respuesta en 16 px medio, con un máximo de 62ch. Altura táctil mínima de 64 px.

**Copy final (pregunta → respuesta):**
1. **¿Qué es Tendido?** → Una app de toros: calendario de festejos con sus carteles, resultados toro a toro, escalafón de matadores, novilleros y rejoneadores, y fichas de toreros, ganaderías y plazas. Además, tu pasaporte de aficionado y avisos de lo que sigues.
2. **¿Qué temporadas y países tiene?** → Las temporadas 2025 y 2026: {2.817} festejos en plazas de España, Francia, Portugal y América (México, Perú, Ecuador, Colombia y Venezuela).
3. **¿Hace falta cuenta?** → No para consultar carteles, resultados o el escalafón. La cuenta, con Google o con tu correo, sirve para guardar lo que sigues, tu pasaporte y tus avisos.
4. **¿Qué es el pasaporte del aficionado?** → Tu registro de las tardes a las que vas. Marcas «Yo estuve» en el festejo y ganas el sello de esa plaza, distinciones como la Puerta Grande y un tarjetero con tus entradas. Lo puedes compartir en una tarjeta para redes.
5. **¿Qué avisos puedo recibir?** → Cuando tu torero torea ese día, el resultado de tus toreros y ganaderías al terminar la tarde, carteles nuevos, corridas cerca de ti y novedades de las ferias que sigues. Cada tipo se activa por separado.
6. **¿Dónde puedo ver los toros por la tele?** → En abierto, en las autonómicas: Telemadrid, Canal Sur, CMM, À Punt y Canal Extremadura. De pago, en OneToro TV y +TOrOs. En Tendido tienes qué retransmite cada una. (Los nombres salen de `canales`.)
7. **¿Está en Google Play o en la App Store?** → Todavía no. Ahora mismo Tendido se usa desde el navegador, en el móvil o en el ordenador, y se puede instalar en la pantalla de inicio. → enlace **Abrir Tendido**.

- Eyebrow **PREGUNTAS** · H2 **Lo que suele preguntarse.**
- **A confirmar por Fran antes de publicar:** la 7 (que no esté en las tiendas y que se pueda instalar como app web) y que la consulta sin cuenta funcione igual en Android.

---

### 3.12 Sección 9 · Llamada final (FLOATING PATHS + SHINY BORDERS)

```
Móvil:                                    Ordenador:
┌──────────────────────────────────────┐  ┌───────────────────────────────────────────┐
│   ～～ líneas de oro flotando ～～    │  │ ～～～～～ líneas de oro flotando ～～～～～  │
│                                      │  │                                           │
│         Nos vemos en                 │  │          Nos vemos en el tendido.         │  ← Bodoni 900, 96 px
│          el tendido.                 │  │   Abre Tendido y apúntate a tu próxima    │
│  Abre Tendido y apúntate a tu        │  │                 tarde.                    │
│  próxima tarde.                      │  │           ( Abrir Tendido ↗ )             │  ← grana, 56 px
│      ( Abrir Tendido ↗ )             │  │   [  App Store  ]   [ Google Play ]       │  ← shiny, «Próximamente»
│ [ App Store ]   [ Google Play ]      │  │                                           │
│      Próximamente en las tiendas     │  │         Próximamente en las tiendas       │
└──────────────────────────────────────┘  └───────────────────────────────────────────┘
```
- FLOATING PATHS: dos capas (`position={1}` y `position={-1}`) con `color: var(--oro)` (`text-…` → `currentColor`). La opacidad del trazo se multiplica por 0,35 (en el original llega a 1,1, demasiado). 36 trazos en ordenador y 18 en móvil. La animación solo corre con la sección a la vista; con reduced-motion se dibujan quietos. Componente cargado con `next/dynamic` y `ssr: false` (es decoración pura); el texto no depende de él.
- SHINY BORDERS (insignias de tienda de adorno): el verde de las manchas se cambia por oro (`#D8B160` / `rgba(216,177,96,.35)`), y el interior por `radial-gradient(circle 80px at 80% -50%, #5a5045, #12100E)`. Contenido: logo de Apple / Google Play (los SVG del original, 22 px) + dos líneas, «Próximamente en» (10 px, mayúsculas, tenue) y «App Store» / «Google Play» (17 px, 600). **No son enlaces ni botones**: se renderizan como `<span role="img" aria-label="App Store, próximamente">`, sin `tabIndex`, con `cursor: default`. Se mantiene el brillo en hover, sin el `scale(1.1)` del interior (que invita a pulsar).
- Copy: H2 **Nos vemos en el tendido.** · texto **Abre Tendido y apúntate a tu próxima tarde.** · botón **Abrir Tendido ↗** · bajo las insignias, en 13 px tenue: **Próximamente en las tiendas.**

### 3.13 Pie

```
(◐) Tendido
La app de toros de GarzaDigital.                    ← medio
Escalafón 2026 · Escalafón 2025 · Ferias · Glosario · Preguntas · Créditos de las fotos · Abrir Tendido
Fotos de plazas y toreros: Wikimedia Commons, con licencias libres (ver créditos).
Capturas: app Tendido. Datos actualizados el 22 de noviembre de 2026.
© 2026 GarzaDigital · garzadigital.es
```
- En ordenador, 3 columnas: marca y frase · enlaces · notas. En móvil, apilado y con 96 px de margen inferior para que el dock no tape el texto.
- **Aviso legal:** la LSSI exige identificar al titular (nombre o razón social, NIF y contacto). No tengo esos datos, así que no hay página de aviso legal en esta versión. **Fran tiene que añadirla antes de publicar con dominio** (y enlazarla en el pie). La web no usa cookies ni formularios, así que no hace falta banner de cookies.

### 3.14 Páginas interiores

Todas comparten: cabecera sólida, migas de pan (`Inicio › Escalafón`), un H1 de página interior, el dock en móvil, la llamada final (sección 9, sin las líneas flotantes) y el pie. Layout de cabecera de página:

```
Móvil:                                   Ordenador:
┌───────────────────────────────┐        ┌──────────────────────────────────────────────────┐
│ Inicio › Escalafón            │        │ Inicio › Escalafón                ╭────────────╮ │
│ Escalafón taurino             │        │ Escalafón taurino 2026            │ foto 4:5   │ │
│ 2026                          │        │ Clasificación de matadores…       │ 360×450    │ │
│ Clasificación de matadores…   │        │ Datos actualizados el 22 nov 2026 ╰────────────╯ │
│ ╭───────────────────────────╮ │        └──────────────────────────────────────────────────┘
│ │ foto 16:9 (pie y licencia)│ │
│ ╰───────────────────────────╯ │
└───────────────────────────────┘
```

**`/escalafon`** (y `/escalafon/2025`)
- H1 **Escalafón taurino 2026** · entradilla: **Clasificación de matadores, novilleros y rejoneadores en la temporada 2026 en plazas de España, Francia y Portugal, ordenada por festejos toreados y, a igualdad, por orejas y rabos. Datos actualizados el {22 de noviembre de 2026}.**
- Foto: F9 (Alejandro Talavante, líder de matadores). Pie: **Alejandro Talavante. Foto: RMNORIEGABMS · CC BY 3.0**. Si en el futuro cambia el líder, la foto sigue siendo esta: es ambiente, no un dato.
- H2 **Matadores de toros** (50 primeros) · H2 **Novilleros** (50) · H2 **Rejoneadores** (50). Cada tabla como la de la sección 4, completa. Encima, una navegación de anclas en chips («Matadores · Novilleros · Rejoneadores»).
- H2 **Cómo se calcula** → «Cuenta cada festejo de la temporada en plazas de España, Francia y Portugal, salvo festivales. El orden es por festejos toreados; a igualdad, por orejas y después por rabos. Una salida a hombros es una tarde con dos orejas o más.»
- Enlace a la otra temporada: **Ver el escalafón de 2025 ↗** / **Ver el escalafón de 2026 ↗**.

**`/ferias`**
- H1 **Ferias taurinas 2026** · entradilla: **Las {42} ferias de la temporada 2026 con sus fechas, su plaza y quién cortó más orejas. Toca una para ver todas sus tardes, toro a toro.**
- Foto: F11 (plaza llena en Mont-de-Marsan). Pie: **Joselito Adame en Mont-de-Marsan, 2014. Foto: Ickx6 · CC BY-SA 4.0**.
- Lista agrupada por mes (H2 por mes: **Marzo**, **Abril**…), con filas como en la sección 6. Al final, H2 **Ferias de 2025** con las de esa temporada (mismo formato, colapsadas por mes con `<details>`).

**`/ferias/[slug]`**
- H1 **{Feria} {año}{ en Ciudad si la ciudad no está en el nombre}: resultados**. Ejemplo: «Feria de Abril 2026 en Sevilla: resultados» · bajo el H1: «{Plaza}, {ciudad} · del {5 de abril} al {26 de abril} de 2026 · {16} festejos».
- Foto de cabecera: la primera foto **libre** de esa plaza en `datos.json` (filtro de §5.2), con pie y licencia. Si no hay, sin foto (la cabecera queda solo tipográfica).
- Cifras (en filete, no en tarjetas): **{N} festejos · {N} orejas · {N} salidas a hombros**.
- H2 **Triunfadores** → tabla: Puesto · Torero · Orejas · Rabos · Tardes · A hombros (top 8, regla de §3.1).
- H2 **Tarde a tarde** → cada festejo como un artículo: H3 «Domingo 12 de abril · Corrida de toros», la ganadería en cursiva Bodoni («Toros de *Fuente Ymbro* y *Murteira Grave*») y una tabla toro a toro (Toro nº · Torero · Ganadería · Resultado, con el texto `resultado` tal cual: «2 orejas», «Ovación», «Silencio»…). Los trofeos se marcan en oro.
- Bloque final: **Sigue esta feria en Tendido** (botón grana «Abrir Tendido») + enlaces **Otras ferias de 2026** (las 2 anteriores y las 2 siguientes por fecha) y **Escalafón 2026**.

**`/glosario`**
- H1 **Glosario taurino** · subtítulo en Bodoni cursiva: **{114} palabras de la plaza, explicadas sin rodeos.**
- Foto: F10 (derechazo de Sánchez Vara en Céret). Pie: **Sánchez Vara en Céret, 2022. Foto: Fabricio Cardenas · CC BY-SA 4.0**.
- Navegación de categorías (chips con ancla): La plaza · El toro · La lidia · El capote · La muleta · La suerte suprema · Presidencia y trofeos · Los protagonistas · Expresiones (las 9 de `glosario[].categoria`, en el orden en que aparecen en el JSON).
- Por categoría: H2 con su nombre, y una `<dl>`: `<dt id="{slug}">` en Bodoni 700 26 px + `<dd>` 16 px medio. Cada término tiene ancla para enlazarlo (`/glosario#veronica`).
- Buscador en cliente (filtra la lista, sin recargar). Placeholder: **Busca una palabra**.

**`/creditos`**
- H1 **Créditos de las fotos** · texto: **Las fotos de plazas y toreros de esta web vienen de Wikimedia Commons y se usan con su licencia libre. Las capturas son de la app Tendido.**
- Tabla: miniatura (64 px) · Qué se ve (pie) · Autor (enlace al archivo en Commons) · Licencia (enlace al texto de la licencia) · Dónde aparece.
- Se genera desde la misma lista de fotos que usa la web (§5.3) más las fotos de plaza de cada feria. Esto garantiza que toda foto publicada tiene su crédito.

**404 (`not-found.tsx`)**
- Centrado. H1 **Esta tarde se ha suspendido.** · texto **La página que buscas no existe o ha cambiado de sitio.** · botones **Ir a la portada** (cristal) y **Abrir Tendido** (grana) · `noindex`.

---

## 4. Coreografía de la portada

Se implementa con `gsap.matchMedia()`. Hay tres ramas: `(min-width:1024px) and (prefers-reduced-motion: no-preference)`, `(max-width:1023px) and (prefers-reduced-motion: no-preference)` y `(prefers-reduced-motion: reduce)`. El ScrollTrigger usa `trigger: envoltorio`, `start: 'top top'`, `end: 'bottom bottom'` y `scrub` (0,6 en móvil y 1 en ordenador). El escenario es `sticky` (sin `pin`). `ScrollTrigger.config({ ignoreMobileResize: true })`.

### 4.1 Entrada al cargar (las dos ramas, solo con CSS)

| t | Elemento | Animación |
|---|---|---|
| 0–1,1 s | Línea 1 del H1 | `filter: blur(14px)→0`, `translateY(32px)→0`, `scale(.94)→1`, `expo.out` ≈ `cubic-bezier(.16,1,.3,1)`. **Opacidad siempre 1** |
| 0,5–1,5 s | Línea 2 del H1 | `clip-path: inset(0 100% 0 0)→inset(0 0 0 0)`, `cubic-bezier(.76,0,.24,1)` |
| 1,0–1,6 s | Subtítulo y botones | `opacity .0→1`, `translateY(12px)→0` (no son LCP) |
| 1,2–2,1 s | Tarjeta que asoma | `translateY(120px)→0`, `expo.out` |

Las clases `.entra-1…4` solo se aplican si `matchMedia('(prefers-reduced-motion: no-preference)')`. Se hace con CSS (`@media (prefers-reduced-motion: no-preference) { … }`): no depende de JS.

### 4.2 Ordenador · recorrido de 3.600 px (1 u = 300 px)

| Tramo (u) | Px | Paso | Qué pasa |
|---|---|---|---|
| 0 → 2 | 0–600 | 2 · Sube la tarjeta | Texto de la portada: `scale 1→1.12`, `blur 0→16px`, `opacity 1→.15` (`power2.inOut`). «Tendidos» de fondo igual. Tarjeta: `y` del valor de asomar → 0 (queda centrada a 85vw × 85vh) (`power3.inOut`). La pista «Baja y ábrela» desaparece en 0–0,3 u |
| 2 → 3,5 | 600–1050 | 3a · Se abre | `clip-path` de la tarjeta → `inset(0 round 0)` (`power3.inOut`). El filete de oro pasa de `inset 14px` a `16px` con radio 24 |
| 3 → 5,5 | 900–1650 | 3b · Sale el móvil | Móvil desde `{y:300, z:-500, rotationX:50, rotationY:-30, scale:.6, autoAlpha:0}` a neutro (`expo.out`) |
| 4,5 → 6 | 1350–1800 | 3c · Insignias y textos | Insignias `{y:100, scale:.7, rotationZ:-10, autoAlpha:0}`→neutro, escalonado 0,2 (`back.out(1.5)`). Texto izquierdo `x:-50→0`; marca derecha `x:50, scale:.8→neutro` (`expo.out`) |
| 6 → 7 | 1800–2100 | 3d · Lectura | Pausa |
| 7 → 7,5 | 2100–2250 | 3e · Cambia la pantalla | Fundido de la captura `hoy` a `festejo` dentro del móvil (`opacity`, 0,5 u). La insignia 1 se mantiene (Borja Jiménez · 2 orejas sigue siendo coherente con la Feria de Abril) |
| 7,5 → 8 | 2250–2400 | Lectura | Pausa |
| 8 → 9 | 2400–2700 | 4a · Recoge | Se oculta el texto de la portada (`set autoAlpha 0`). Se muestra la llamada final (`autoAlpha 1`, `scale .8`, `blur 30px`). Móvil, insignias y textos: `{scale:.9, y:-40, z:-200, autoAlpha:0}`, escalonado 0,05 (`power3.in`) |
| 9 → 10,5 | 2700–3150 | 4b · Se cierra | Tarjeta `clip-path → inset(7.5vh 7.5vw round 40px)` (`expo.inOut`). A la vez, la llamada `scale 1, blur 0` |
| 10,5 → 12 | 3150–3600 | 4c · Se va | Tarjeta `y → -(100vh + 300px)` (`power3.in`). Queda la llamada «Tu próxima tarde ya tiene cartel.» y, al final del envoltorio, empieza la sección 2 |

- Inclinación con el ratón (como el original, con `requestAnimationFrame`): `rotationY ±12`, `rotationX ±12`, 1,2 s `power3.out`. Solo si `(hover:hover) and (pointer:fine)` y mientras la portada está a la vista (IntersectionObserver, no `scrollY`).
- Los botones de la llamada solo reciben foco mientras son visibles (`inert` cuando `autoAlpha` es 0).

### 4.3 Móvil y tableta · recorrido de 1.500 px (1 u = 150 px)

| Tramo (u) | Px | Paso | Qué pasa |
|---|---|---|---|
| 0 → 3 | 0–450 | 2 · Sube la tarjeta | Texto de la portada: `scale 1→1.06`, `blur 0→10px`, `opacity 1→0`. Tarjeta `y` → 0 (queda a `inset(12px 4vw round 32px)`) |
| 3 → 4 | 450–600 | 3a · Se abre | `clip-path → inset(0 round 0)` |
| 3,5 → 6 | 525–900 | 3b · Sale el móvil | Móvil desde `{y:120, scale:.85, autoAlpha:0}` (sin `z` ni `rotationX`: menos coste en GPU) a neutro, `expo.out`. Marca «TENDIDO» desde `y:-20, autoAlpha:0` |
| 5 → 6,5 | 750–975 | 3c · Insignias | Como en ordenador, pero con `y:40` |
| 6 → 7 | 900–1050 | 3d · Titular | «El cartel, el resultado y tu pasaporte.» `y:20→0, autoAlpha 0→1` |
| 3,5 → 10 | 525–1500 | Giro suave | El móvil va de `rotationY -8` a `4` y de `rotationX 4` a `0` (sustituye al giro con el ratón) |
| 7 → 10 | 1050–1500 | Lectura | Pausa. Al terminar el envoltorio, la tarjeta abierta sube con el scroll normal y entra la sección 2. **En móvil no hay recogida ni llamada dentro de la portada** (la llamada la cubren el dock y la sección 9) |

El dock aparece cuando el scroll pasa de 600 px (tarjeta abierta): `translateY(120%)→0` en 300 ms.

### 4.4 Con reduced-motion

El envoltorio tiene `height: auto` y el escenario `position: relative`. Se renderiza el paso 1 (sin entrada animada) y, debajo, la tarjeta ya abierta, con la maquetación del paso 3 (estática, sin rotaciones, insignias en su sitio). No se carga GSAP.

---

## 5. Capturas y fotos

### 5.1 Antes de generar capturas: quitar las fotos de uso personal

La app muestra en sus pantallas fotos de Cultoro con licencia «solo uso personal» (por ejemplo, el avatar de David de Miranda en el escalafón o la foto de la plaza en algunas fichas de festejo). **Ninguna puede salir en la web.** He preparado un parche para la herramienta de capturas de escritorio (`Capturas.kt`, que no forma parte de la app publicada): con la variable `SOLO_LIBRES=1` quita del `datos.json` cargado todas las fotos cuya licencia contiene «personal». La app pinta entonces sus sustitutos (iniciales, hierro o ilustración). Lo he probado: compila y funciona.

```bash
cd /home/claude/w/src/tendido
cp composeApp/src/desktopMain/kotlin/app/toros/Capturas.kt /tmp/Capturas.kt.bak
patch -p1 < /home/claude/tendido-web-seo/docs/capturas-solo-libres.patch
# … generar las capturas (5.2) …
cp /tmp/Capturas.kt.bak composeApp/src/desktopMain/kotlin/app/toros/Capturas.kt   # restaurar
```
Aviso: la tarea escribe en `capturas/<nombre>.png` del proyecto de la app (sobrescribe las de revisión). Hay que copiar cada una nada más generarla. Yo ya regeneré varias durante el diseño, así que algunas de esa carpeta están ahora en su versión «solo libres» o «con pasaporte».

### 5.2 Lista exacta de capturas

Todas con `SOLO_LIBRES=1 ANCHO=412 ALTO=900`, lo que da PNG de **824 × 1800** (densidad 2). Destino: `public/capturas/<destino>.png`. El constructor genera además `public/capturas/mini/<destino>.webp` a 48 × 105 para el fondo del carrusel.

`SEMANA` es relativa a la fecha del día en que se ejecuta. Hay que calcularla para que la semana sea la del **20 al 26 de abril de 2026** (Feria de Abril):
```bash
S=$(python3 -c "import datetime as d;t=d.date.today();m=t-d.timedelta(t.weekday());print(-((m-d.date(2026,4,20)).days//7))")   # hoy (26-11-2026) da -31
```

| Destino | `SOLO=` | Variables extra | Dónde va |
|---|---|---|---|
| `hoy.png` | `01_hoy` | `SEMANA=$S` | Pantalla del móvil de la portada; carrusel 1; imagen OG |
| `calendario.png` | `02_calendario` | — | Carrusel 2 |
| `festejo.png` | `06_festejo` | `FESTEJO=2656` | Carrusel 3 (inicial); segunda pantalla de la portada (paso 3e en ordenador) |
| `escalafon.png` | `03_escalafon` | — | Carrusel 4 |
| `torero.png` | `07_torero` | `TORERO=roca-rey` | Carrusel 5 |
| `liga.png` | `40_liga` | — | Carrusel 6 |
| `mapa.png` | `29_mapa` | — | Carrusel 7 |
| `glosario.png` | `13_glosario` | — | Carrusel 8 |
| `pasaporte.png` | `25_pasaporte` | `PASAPORTE=1 CONSESION=1` | Sección 5, paso 01 (y la única en móvil) |
| `logro.png` | `32_logro` | `PASAPORTE=1 CONSESION=1 LOGRO=1` | Sección 5, paso 02 |
| `tarjetero.png` | `35_tarjetero` | `PASAPORTE=1 CONSESION=1` | Sección 5, paso 03 |
| `tarjetas.png` | `30_tarjetas` | `PASAPORTE=1 CONSESION=1` | Sección 5, paso 04 |

Comando tipo (una por una; cada una tarda unos 8 s):
```bash
cd /home/claude/w/src/tendido
SOLO_LIBRES=1 ANCHO=412 ALTO=900 SEMANA=$S SOLO=01_hoy timeout 120 ./gradlew --offline :composeApp:capturas --rerun -q && cp capturas/01_hoy.png /home/claude/tendido-web-seo/public/capturas/hoy.png
```
No usar `41_circuito`: en mis pruebas se quedó colgada más de 5 minutos.

Comprobación obligatoria antes de publicarlas: abrir cada PNG y verificar que ninguna foto visible muestre en su pie «Cultoro» o «solo uso personal». Las que yo he generado con el parche estaban limpias: la de Roca Rey es de Gabrielaanthea (CC BY-SA 4.0), la de la Maestranza de cesar.ruiz (CC BY-SA 3.0) y la del cartel de Guadalajara de Heterotrofo (CC BY-SA 4.0).

Recursos de la app que también se copian (son de Fran, no son fotos de terceros):
- `composeResources/files/logros/puerta-grande/miniatura.webp` → `public/app/medalla-puerta-grande.webp` (insignia 2 de la portada y medalla de la sección 5).
- `/home/claude/tendido-web/icono.svg` → logo de la cabecera, el dock y el pie (sin el `rect` de fondo). `icono-192.png` / `icono-512.png` → favicon y `apple-touch-icon`.

### 5.3 Fotos reales (solo licencias libres)

Origen: `composeApp/src/commonMain/composeResources/files/img/`. Destino: `public/fotos/` (mismo nombre). Todas miden 900 px de ancho como máximo: no se muestran a más de 900 px CSS. Las fotos **no se recortan ni se retocan como archivo**: los degradados, la opacidad y las máscaras van por CSS, encima.

| Id | Archivo | Qué se ve | Autor | Licencia | Dónde va |
|---|---|---|---|---|---|
| F1 | `c_plaza_real_maestranza_de_caballeria_de_sevilla_0.webp` | Ruedo y tendidos de la Real Maestranza | cesar.ruiz | CC BY-SA 3.0 | Fondo de la tarjeta de la portada (16 %) · Plazas: Sevilla |
| F2 | `c_plaza_las_ventas_2.webp` | Fachada de Las Ventas | antomoro | FAL (Licencia Arte Libre) | Plazas: Madrid |
| F3 | `c_plaza_pamplona_2.webp` | Puertas rojas de la plaza de Pamplona | Appie Verschoor | CC BY-SA 2.0 | Plazas: Pamplona |
| F4 | `c_plaza_valencia_1.webp` | Plaza de toros de Valencia | Dorieo | CC BY-SA 3.0 | Plazas: Valencia |
| F5 | `c_plaza_zaragoza_3.webp` | Plaza de La Misericordia, Zaragoza | Zarateman | CC0 | Plazas: Zaragoza |
| F6 | `c_plaza_el_puerto_de_santa_maria_2.webp` | Callejón y ruedo de El Puerto (vertical) | Emijrp | GFDL | Plazas: El Puerto |
| F7 | `c_plaza_cordoba_2.webp` | Talavante con el capote en Los Califas, Córdoba | David Molina | CC BY 2.0 | Sección 7 (avisos) |
| F8 | `m_c_ganaderia_el_pilar_0.webp` | Gómez del Pilar a portagayola en Las Ventas | C. Quijano Garrido | CC BY-SA 4.0 | Sección 6 (ferias) |
| F9 | `l_torero_alejandro-talavante.webp` | Alejandro Talavante con la muleta | RMNORIEGABMS | CC BY 3.0 | `/escalafon` |
| F10 | `c_torero_sanchez_vara_0.webp` | Sánchez Vara, derechazo en Céret (2022) | Fabricio Cardenas | CC BY-SA 4.0 | `/glosario` |
| F11 | `l_torero_joselito-adame.webp` | Joselito Adame en Mont-de-Marsan, plaza llena (2014) | Ickx6 | CC BY-SA 4.0 | `/ferias` |

Además, de forma dinámica: los avatares del escalafón (primera foto libre de cada torero) y la cabecera de cada `/ferias/[slug]` (primera foto libre de la plaza). En ambos casos se filtra con:
```ts
const LIBRES = /^(CC0|CC BY|CC BY-SA|FAL|GFDL|Dominio público|Public domain)/i
const esLibre = (f: Foto) => !!f.licencia && LIBRES.test(f.licencia) && !/personal/i.test(f.licencia)
```
Cuidado con los pies de `datos.json`: algunas fotos están asignadas a una plaza pero son de otra (por ejemplo, `c_plaza_cordoba_0/1` son de Villanueva de Córdoba, `c_plaza_malaga_1` de Fuengirola y `c_plaza_san_sebastian_0` de San Sebastián de los Reyes). En las cabeceras dinámicas, el pie visible es **«Foto: {autor} · {licencia}»** sin decir qué plaza es, y el texto alternativo es el `pie` del archivo sin «File:» ni la extensión.

Enlaces de las licencias:
- CC BY / CC BY-SA x.y → `https://creativecommons.org/licenses/{by|by-sa}/{x.y}/deed.es` (para «2.5 ES» y «3.0 ES»: `…/by-sa/2.5/es/deed.es`).
- CC0 → `https://creativecommons.org/publicdomain/zero/1.0/deed.es`
- FAL → `https://artlibre.org/licence/lal/es/`
- GFDL → `https://www.gnu.org/licenses/fdl-1.3.html`
- Dominio público → sin enlace.
- Archivo en Commons → `https://commons.wikimedia.org/wiki/` + `pie` con los espacios cambiados por `_`.

### 5.4 Imagen Open Graph

- `/opengraph-image` (portada), 1200 × 630 con `next/og`: fondo zaino con los «tendidos» · a la izquierda, «Tendido» en Bodoni 900 de 40 px en oro, y debajo «Toda la temporada, / toro a toro.» en Bodoni 900 de 76 px (marfil, la segunda línea en oro) · a la derecha, el iPhone con `hoy.png` (330 px de ancho, girado 6°, cortado por abajo). Las fuentes se leen de los TTF de la app (`composeResources/font/bodoni_black.ttf`, `bodoni_italic_bold.ttf`), copiados a `assets/og/`.
- Páginas interiores: una plantilla dinámica con el mismo fondo, eyebrow en oro («ESCALAFÓN 2026», «FERIA DE ABRIL · SEVILLA», «GLOSARIO TAURINO»), título en Bodoni 900 (64–80 px, máximo 2 líneas) y una línea de dato («Alejandro Talavante, 62 festejos · Roca Rey, 116 orejas», «16 festejos · Más orejas: David de Miranda y Roca Rey»). Logo abajo a la izquierda.

---

## 6. Plan SEO

### 6.1 Base técnica

- `NEXT_PUBLIC_SITE_URL` (sin barra final): `metadataBase = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000')`. `NEXT_PUBLIC_APP_URL` vale por defecto `https://tendido-silk.vercel.app`.
- **Mientras no haya dominio**: si `NEXT_PUBLIC_SITE_URL` no está definida, o si `VERCEL_ENV !== 'production'`, `robots.txt` devuelve `Disallow: /` y todas las páginas llevan `robots: { index: false }`, para no indexar el `*.vercel.app` de pruebas y luego tener contenido duplicado.
- `<html lang="es">`, `og:locale = es_ES`.
- Canónica en cada página (`alternates.canonical`), sin barra final y sin parámetros.
- Todo es estático (SSG). `/ferias/[slug]` con `generateStaticParams` y `dynamicParams = false`.
- `app/sitemap.ts`: portada (prioridad 1), `/escalafon` (0,9), `/ferias` (0,9), `/glosario` (0,8), `/escalafon/2025` (0,6), las 83 `/ferias/[slug]` (0,7 las de 2026 y 0,5 las de 2025) y `/creditos` (0,2). `lastModified` = `datos.generado`.
- `app/robots.ts`: `Allow: /` + `Sitemap: {SITE}/sitemap.xml` (en producción con dominio).
- `app/manifest.ts`: nombre «Tendido», `theme_color #12100E`, `background_color #12100E`, iconos 192 y 512.
- Favicon: `icono.svg` (con su fondo zaino) y `apple-touch-icon` de 180 (`icono-180.png`).
- Títulos: plantilla `%s · Tendido`. La portada tiene título propio, sin plantilla.

### 6.2 Palabras clave objetivo

| Página | Principal | Secundarias (long tail) |
|---|---|---|
| `/` | app de toros | app taurina, resultados de corridas de toros, calendario taurino 2026, carteles de toros, pasaporte taurino, avisos de corridas, dónde ver toros en la tele |
| `/escalafon` | escalafón taurino 2026 | escalafón de matadores 2026, escalafón de novilleros 2026, escalafón de rejoneadores 2026, quién ha toreado más corridas en 2026, toreros con más orejas 2026 |
| `/escalafon/2025` | escalafón taurino 2025 | escalafón de matadores 2025, escalafón de novilleros 2025 |
| `/ferias` | ferias taurinas 2026 | calendario de ferias taurinas, triunfadores de las ferias 2026, ferias taurinas 2025 |
| `/ferias/[slug]` | {feria} {año} resultados | {feria} {año} toros, triunfador {feria} {año}, corridas {feria} {año}, carteles {feria} {año} (p. ej. «san isidro 2026 resultados», «feria de abril 2026 toros», «san fermín 2026 corridas resultados») |
| `/glosario` | glosario taurino | vocabulario taurino, términos taurinos, qué es una verónica, qué es el volapié, qué significa el pañuelo azul, qué es la puerta del príncipe |

Lo realista: la portada difícilmente gana «app de toros» frente a webs con años de historia, al menos al principio. El tráfico de Google vendrá de las 83 páginas de ferias y del escalafón, que tienen datos propios y estructurados. Por eso la portada las enlaza de forma visible (secciones 4 y 6).

### 6.3 Metadatos por página

| Página | `title` (≤ 60) | `description` (≤ 155) |
|---|---|---|
| `/` | Tendido · App de toros: carteles, resultados y escalafón | Calendario de festejos, resultados toro a toro, escalafón 2026 y fichas de 385 toreros y 817 plazas. Con pasaporte del aficionado y avisos. |
| `/escalafon` | Escalafón taurino 2026: matadores, novilleros y rejoneadores | Clasificación 2026 por festejos, orejas y rabos en plazas de España, Francia y Portugal. Lidera Alejandro Talavante con 62 tardes. Actualizado. |
| `/escalafon/2025` | Escalafón taurino 2025: matadores, novilleros y rejoneadores | Clasificación completa de la temporada 2025 por festejos, orejas y rabos en plazas de España, Francia y Portugal. |
| `/ferias` | Ferias taurinas 2026: fechas, plazas y triunfadores | Las 42 ferias taurinas de 2026, de Fallas al Pilar, con sus fechas, su plaza y quién cortó más orejas. Resultados toro a toro de cada tarde. |
| `/ferias/[slug]` | {Feria} {año}: resultados y triunfadores | {Feria} {año} en {plaza}, {ciudad}: {N} festejos del {inicio} al {fin}. Triunfadores y resultados toro a toro de todas las tardes. |
| `/glosario` | Glosario taurino: 114 palabras de la plaza explicadas | Qué es una verónica, el volapié o el pañuelo azul. 114 términos taurinos de la plaza, el toro, la lidia y los trofeos, explicados sin rodeos. |
| `/creditos` | Créditos de las fotos | Autores y licencias de las fotos de plazas y toreros que se usan en la web de Tendido. |

Los `title` de las páginas interiores llevan además el sufijo « · Tendido» de la plantilla; si con él pasan de 60 caracteres, se usa `title.absolute` sin sufijo (pasa con los dos escalafones). Las cifras de los textos («62 tardes», «42 ferias», «114 términos») se generan desde los datos, no se escriben a mano. Si una `description` pasa de 155 caracteres, se recorta por la última coma antes del límite.

Open Graph y Twitter: `og:type` es `website` en la portada y `article` en las demás · `og:image` con su imagen (§5.4), `og:image:alt` con el H1 de la página · `twitter:card = summary_large_image`.

### 6.4 Encabezados

- Un solo `h1` por página: los indicados en §3.
- Portada: `h1` «Toda la temporada, toro a toro.» · `h2` «El cartel, el resultado y tu pasaporte.» (tarjeta) · `h2` en cada sección (2–9) · `h3` en el título del carrusel, los pasos del pasaporte, «Dónde verla en la tele» y las preguntas (`summary` > `h3`).
- La llamada «Tu próxima tarde ya tiene cartel.» es `p` con estilo de `h2`, porque se repite con la sección 9.

### 6.5 Datos estructurados (JSON-LD)

Un `<script type="application/ld+json">` por página con `@graph`.

**Portada:**
```json
{
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "{SITE}/#garzadigital", "name": "GarzaDigital", "url": "https://garzadigital.es" },
    { "@type": "WebSite", "@id": "{SITE}/#web", "url": "{SITE}", "name": "Tendido", "inLanguage": "es-ES", "publisher": { "@id": "{SITE}/#garzadigital" } },
    { "@type": ["MobileApplication", "WebApplication"], "@id": "{SITE}/#app", "name": "Tendido",
      "description": "App de toros: calendario de festejos, resultados toro a toro, escalafón taurino, fichas de toreros, ganaderías y plazas, y pasaporte del aficionado.",
      "applicationCategory": "SportsApplication", "operatingSystem": "Android, Web",
      "url": "{APP_URL}", "inLanguage": "es-ES", "author": { "@id": "{SITE}/#garzadigital" },
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "EUR" },
      "screenshot": ["{SITE}/capturas/hoy.png", "{SITE}/capturas/festejo.png", "{SITE}/capturas/pasaporte.png"] },
    { "@type": "FAQPage", "mainEntity": [ { "@type": "Question", "name": "¿Qué es Tendido?", "acceptedAnswer": { "@type": "Answer", "text": "…" } } ] }
  ]
}
```
- `offers.price = 0`: la web app es de uso libre. **Fran tiene que confirmarlo**; si no, se quita `offers`.
- No se ponen `aggregateRating` ni reseñas: no existen y no se inventan. (Sin ellas Google no muestra el fragmento enriquecido de app, pero el marcado sigue ayudando a entender la página.)
- FAQPage: las 7 preguntas, con el texto de la respuesta sin HTML. Google ya casi no lo muestra como fragmento enriquecido, pero es marcado válido y fiel a la página.

**`/escalafon`:** `BreadcrumbList` (Inicio › Escalafón) + `ItemList` por categoría (`name`: «Escalafón de matadores 2026», `itemListOrder`: `Descending`, `numberOfItems`, `itemListElement` → `ListItem{position, item:{@type:"Person", name}}`, los 50 primeros).

**`/ferias`:** `BreadcrumbList` + `ItemList` de las ferias (`ListItem{position, url, name}`).

**`/ferias/[slug]`:** `BreadcrumbList` (Inicio › Ferias › {Feria} {año}) + `ItemList` de festejos, cada uno como `SportsEvent`:
```json
{ "@type": "SportsEvent", "name": "Corrida de toros · Feria de Abril 2026", "startDate": "2026-04-12",
  "eventStatus": "https://schema.org/EventScheduled", "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
  "location": { "@type": "Place", "name": "Real Maestranza de Caballería", "address": { "@type": "PostalAddress", "addressLocality": "Sevilla", "addressRegion": "Sevilla", "addressCountry": "ES" } },
  "performer": [ { "@type": "Person", "name": "…" } ],
  "superEvent": { "@type": "Event", "name": "Feria de Abril 2026" } }
```
(La hora no está en `festejos`, así que se pone solo la fecha. `addressCountry` en ISO, a partir de `pais`: España ES, Francia FR, Portugal PT, México MX, Perú PE, Ecuador EC, Colombia CO, Venezuela VE. **Ojo:** `plazas[].pais` tiene valores sucios («(Guanajuato) México», «Máxico», «Poirtugal», «Colomnbia», «Parú», «) Perú»), así que se normaliza buscando la raíz dentro del texto (`/m[aá]xico|méxico/i`→MX, `/po.?rtugal/i`→PT, `/p[ae]rú/i`→PE, `/colom/i`→CO, `/ecuador/i`→EC, `/venezuela/i`→VE, `/españa/i`→ES, `/francia/i`→FR). Si no casa ninguno, se omite `addressCountry`. Para el escalafón se usa `paisDe` tal como está en `Repositorio.kt`, para que las cifras coincidan con la app.)

**`/glosario`:** `BreadcrumbList` + `DefinedTermSet` (`name` «Glosario taurino», `hasDefinedTerm` → `DefinedTerm{name, description, url: {SITE}/glosario#{slug}}` × 114).

**`/creditos`:** solo `BreadcrumbList`.

### 6.6 Enlaces internos

- Cabecera: Escalafón · Ferias · Glosario (en todas las páginas).
- Portada → `/escalafon` (CTA secundario del H1, sección 4) · → `/ferias` y 8 × `/ferias/[slug]` (sección 6) · → `/glosario` (carrusel 8 y la pregunta 1, que enlaza «glosario» en el texto) · → `/creditos` (pies y pie de página).
- `/escalafon` ↔ `/escalafon/2025` · → `/ferias`.
- `/ferias` → 83 fichas · cada ficha → `/ferias` (miga), 4 ferias vecinas por fecha, la misma feria del otro año si existe («San Isidro 2025 ↗») y `/escalafon`.
- `/glosario`: en las fichas de feria, la primera aparición de «a hombros», «oreja», «rabo», «aviso» e «indulto» enlaza a su ancla del glosario (máximo 5 enlaces por página).
- Texto de los enlaces: siempre descriptivo («Ver el escalafón completo», «San Isidro 2025»), nunca «aquí» ni «más».

---

## 7. Rendimiento y accesibilidad

### 7.1 Presupuesto (móvil gama media, 4G lento de Lighthouse)

| Métrica | Objetivo |
|---|---|
| LCP | < 2,0 s (máximo aceptable 2,5 s). El LCP es el H1, texto renderizado en el servidor |
| CLS | < 0,02 |
| INP | < 150 ms |
| JS inicial (gzip) | ≤ 130 KB en la portada (runtime de Next + hero en estado estático) |
| JS diferido | GSAP + ScrollTrigger ≈ 45 KB · motion (LazyMotion `domMax`) ≈ 25 KB · FloatingPaths al final |
| Peso de la portada al cargar | ≤ 450 KB transferidos antes de la primera interacción |

Reglas para cumplirlo:
1. **El H1 no depende de JS ni de opacidad.** La entrada es CSS con `filter`/`transform` y opacidad 1. Fuentes con `display: swap` y la métrica de reserva que calcula `next/font` (sin saltos).
2. **GSAP en diferido:** el componente de la portada se renderiza en el servidor en estado de paso 1. En el cliente, `useEffect` → `requestIdleCallback(() => import('gsap') + import('gsap/ScrollTrigger'), { timeout: 1200 })`. Si el usuario ya ha bajado antes de que cargue, ScrollTrigger se ajusta a la posición actual (`ScrollTrigger.refresh()` al registrar). Con reduced-motion no se importa.
3. **motion** solo en el carrusel y en las plazas, cada uno con `next/dynamic` y su HTML de servidor (la tarjeta central y la lista en estado inicial, para SEO y para no saltar). Se hidratan cuando están a 600 px de entrar (IntersectionObserver).
4. **Imágenes con `next/image`**, `formats: ['image/avif','image/webp']`, `quality: 72`, siempre con `sizes`:
   - Captura en el móvil de la portada: `sizes="280px"`, `loading="eager"`, **sin `priority`** (no es el LCP y en móvil no se ve hasta hacer scroll). La segunda captura (`festejo`), en diferido.
   - Carrusel: `sizes="(min-width:1024px) 246px, 204px"`, en diferido salvo la central.
   - Plazas: `sizes="(min-width:1024px) 62vw, calc(100vw - 40px)"`, la primera en diferido con `fetchPriority="low"` y el resto al activarse.
   - F1 en la tarjeta: `sizes="100vw"`, `quality: 50` (va al 16 %).
   - `placeholder="blur"` con `blurDataURL` generado en build para las fotos.
5. **Sin `backdrop-filter` en cadena:** como mucho 3 elementos con desenfoque a la vista a la vez. En móviles de gama baja (`navigator.hardwareConcurrency <= 4` o `connection.saveData`), las insignias y el dock usan un fondo sólido `rgba(41,36,31,.92)` en lugar de desenfoque, y el grano de película no se pinta.
6. **Sticky en lugar de pin** (ver §3.4): CLS 0 al hidratar.
7. Sin analítica con cookies. Si se quiere medir, Vercel Analytics o Speed Insights (sin cookies), cargados después de `load`.
8. Cabeceras: `Cache-Control: public, max-age=31536000, immutable` en `/_next/static`, `/capturas` y `/fotos`.

### 7.2 Accesibilidad

- Contraste: ver la tabla de §2.1. La grana nunca va como texto sobre zaino.
- Un solo `h1`, regiones `header`/`main`/`footer`, `nav` con `aria-label="Principal"`, enlace «Saltar al contenido» (visible al recibir foco, arriba a la izquierda, fondo oro y texto zaino).
- Todas las fotos y capturas con `alt` descriptivo (textos en §3). Las decorativas (F1 en la tarjeta, el fondo del carrusel, los «tendidos», el grano, las líneas flotantes) con `alt=""` o `aria-hidden`.
- Área táctil mínima de 44 × 44 px (botones de 48 px en móvil, puntos del carrusel con área de 44).
- Teclado: carrusel con flechas, plazas con Tab y Enter o Espacio, menú con Esc, FAQ nativa. Orden de foco igual al visual.
- Las insignias de tienda no son interactivas y lo dicen («Próximamente»).
- Idioma: `lang="es"`. Los nombres en otra lengua («À Punt») no necesitan `lang`.

### 7.3 Foco, toque y estados

| Elemento | Hover (puntero fino) | Foco (teclado) | Pulsado / toque |
|---|---|---|---|
| Botón grana | fondo `color-mix(in oklch, var(--grana), white 8%)`, `translateY(-1px)` | `outline: 2px solid var(--marfil); outline-offset: 3px` | `scale(.97)` + fondo `--grana-oscura`, 120 ms |
| Botón de cristal | más luz en el fondo (ver CSS de §3.3) | `outline: 2px solid var(--oro); outline-offset: 3px` | `scale(.97)` + sombra interior |
| Enlace de oro | el filete inferior pasa de 40 % a 100 % de opacidad; la flecha se mueve 2 px arriba y a la derecha | contorno de oro, 3 px de separación | la flecha vuelve a su sitio |
| Fila de feria o escalafón | fondo `--superficie` | contorno de oro por dentro (`outline-offset: -2px`) | fondo `--superficie-alta` |
| Nombre de plaza | activación (ver §3.6) | contorno de oro + se activa | se activa |
| Tarjeta lateral del carrusel | brillo de 0,6 a 0,75 | — (el foco está en el carrusel) | pasa al centro |
| FAQ `summary` | la pregunta pasa a oro | contorno de oro | el «+» gira 45° |

- `-webkit-tap-highlight-color: transparent`. El estado pulsado sustituye al resaltado del sistema.
- `:focus-visible` en lugar de `:focus` (no se ve el contorno al tocar).
- `@media (hover: none)`: sin estados de hover persistentes.

### 7.4 Con reduced-motion

Portada estática (§4.4), carrusel sin muelles (cambio instantáneo con fundido de 150 ms), plazas sin recorte (fundido de 150 ms) ni autoplay, medalla sin giro, notificaciones sin entrada, líneas flotantes quietas y `scroll-behavior: auto`.

---

## 8. Navegación móvil

### 8.1 Cabecera
Ver §3.3: logo y «Menú» (cristal). Mide 64 px y no es fija mientras dura la portada. Después pasa a fija con cristal oscuro y se oculta al bajar y reaparece al subir (umbral de 12 px, transición de 200 ms), para dejar sitio en pantallas pequeñas.

### 8.2 Dock (GLASS DOCK adaptado)
```
┌──────────────────────────────────────────────┐
│ (◐)  Tendido               ( Abrir Tendido ) │   64 px de alto, a 12 px de los lados y a 16 px + safe-area del borde inferior
│      Sin descargar nada                      │
└──────────────────────────────────────────────┘
```
- Solo en `< 1024px`. Contenido: logo de 32 px · «Tendido» (Bodoni 900, 16 px) sobre «Sin descargar nada» (12 px, medio) · botón grana «Abrir Tendido» de 48 px.
- Material: **no** se usa el filtro SVG `#glass-distortion` del original (`feDisplacementMap` con escala 200 es caro y deforma el texto). Se usa `background: linear-gradient(180deg, rgba(41,36,31,.72), rgba(18,16,14,.78)); backdrop-filter: blur(18px) saturate(1.3)`, la sombra interior blanca del original en marfil al 18 % y `0 18px 40px -10px rgba(0,0,0,.8)`. Radio de 24 px. Se mantiene la curva elástica `cubic-bezier(0.175, 0.885, 0.32, 2.2)` solo en el hundimiento al tocar (`scale(.98)`, 300 ms).
- Aparece con el scroll pasado de 600 px en la portada (desde el principio en las interiores) y se oculta cuando la llamada final (sección 9) está a la vista: no tiene sentido mostrar dos botones iguales. También se oculta con el menú abierto.
- `padding-bottom: env(safe-area-inset-bottom)`. El `body` reserva 96 px abajo en móvil.
- Es un `nav` con `aria-label="Acceso rápido"`. El botón enlaza a la web app.

### 8.3 Menú
Ver §3.3. El foco va al primer enlace al abrir y vuelve a «Menú» al cerrar. Bloquea el scroll del `body` (`overflow: hidden`, compensando el ancho de la barra de scroll en ordenador). Animación: `clip-path` de arriba abajo en 300 ms (fundido con reduced-motion).

### 8.4 Estados globales
- Carga: no hay pantallas de carga (todo es estático). Las imágenes usan `placeholder="blur"`.
- Sin JavaScript: se ve todo (portada en paso 1 y, debajo, la tarjeta abierta en estático; carrusel como fila con desplazamiento horizontal `scroll-snap`; plazas con la primera foto y la lista; FAQ nativa).
- Enlaces externos (web app, canales, Commons): `rel="noopener"`. La web app se abre en la misma pestaña (es la conversión); los canales y Commons, en una nueva.

---

## 9. Pendiente de Fran (antes de publicar)

1. Dominio → `NEXT_PUBLIC_SITE_URL` (hasta entonces, la web no se indexa: §6.1).
2. Aviso legal con su NIF y contacto (LSSI): §3.13.
3. Confirmar que Tendido es gratis (`offers.price = 0`) y las respuestas 3 y 7 de las preguntas.
4. Revisar las capturas finales con el parche `SOLO_LIBRES` (§5.1) y restaurar `Capturas.kt` después.
5. Los datos de la web son una foto fija de `datos.json`: para actualizarlos, hay que volver a hacer el build cuando cambie (por ejemplo, con un deploy hook de Vercel cuando se publique la app).
