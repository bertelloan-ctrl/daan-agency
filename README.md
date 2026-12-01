# DAAN Agency · sitio web

Next.js 15 (App Router) · React 19 · Tailwind CSS 4. Fuente Archivo variable auto-hospedada.
El movimiento corre con un solo script ligero (`lib/interactions.js`, sin dependencias) para mantener 60 fps con decenas de videos.

## Arrancar

```bash
npm install
npm run dev          # abre la dirección que muestra la terminal
npm run build        # producción (Netlify lo hace solo)
npm run preview      # genera una versión estática en /out
```

En Netlify define `NEXT_PUBLIC_SITE_URL` y `SITE_URL` con `https://daanagencymex.com`. Si faltan, el sitio usa ese dominio de todas formas.

## Dónde se edita todo

**Todo el contenido vive en un solo archivo: `data/content.json`.**

| Qué | Dónde |
|---|---|
| Biblioteca de piezas (cada video o imagen, su cliente y título) | `library` |
| Clips que rotan en los dos picos del hero | `hero.peakA`, `hero.peakB` |
| Tira de reels bajo el hero | `strip` |
| Pestañas por giro y sus piezas | `sectors` |
| Muro de reels en movimiento | `wall` |
| Antes y después | `beforeAfter` |
| Video horizontal que crece con el scroll | `film` |
| Servicios y su video | `services` (`@metrics` = gráfico de métricas) |
| Proceso | `process` (`@plan` = gráfico del plan) |
| Detrás de cámaras | `bts` |
| Caso con métricas reales | `case` |
| Producto | `products` |
| Manifiesto y franja tipográfica | `manifesto`, `band` |
| WhatsApp, Instagram, correo, menú | `data/site.ts` |
| Logos del marquee | `data/clients.ts` |

Las secciones usan el `id` de la biblioteca. Si escribes un id que no existe, el build falla con el nombre exacto, así nunca se publica un hueco.

## Agregar un video nuevo

1. Codifícalo ligero (vertical, 540 px, sin audio, máximo ~14 s):
   ```bash
   ffmpeg -i entrada.mov -an -t 14 -vf "scale=540:-2,fps=30,format=yuv420p" \
     -c:v libx264 -crf 28 -maxrate 1100k -bufsize 2200k -movflags +faststart public/assets/work/mi-pieza.mp4
   ffmpeg -ss 3 -i entrada.mov -frames:v 1 -vf scale=540:-2 -q:v 72 public/assets/work/mi-pieza.webp
   ```
2. Agrégalo a `library` en `data/content.json`:
   ```json
   {"id": "mi-pieza", "kind": "video", "src": "/assets/work/mi-pieza.mp4", "poster": "/assets/work/mi-pieza.webp", "client": "Cliente", "title": "Qué es", "ratio": "9/16"}
   ```
3. Pon `"mi-pieza"` en la sección donde quieras que aparezca (`sectors`, `wall`, `strip`…).

Horizontal: usa `"ratio": "16/9"`. Imagen: `"kind": "image"` sin `poster`.

## Carpetas de material

| Carpeta | Qué hay |
|---|---|
| `public/assets/work/` | Material nuevo (noviembre 2026) y antes/después |
| `public/assets/projects/` | Primer lote de portafolio |
| `public/assets/hero/` | Clips recortados para los picos del hero |
| `public/assets/clients/` | Logos en versión perla sobre transparente |
| `public/assets/logos/` | Logo y monograma DAAN |

## Componentes

`components/`: Header, Hero, ReelStrip, ClientsMarquee, Band, Sectors, Services, WorkGrid, BeforeAfter, Film, Process, BehindScenes, CaseStudies, ProductBrands, WhyDaan, CTA, Footer, Visual, Interactions.
`components/ui/`: Media (video lazy + tarjeta), Lines (titular con máscara), Icons.

Los videos no descargan nada hasta acercarse a la pantalla, solo se reproducen mientras se ven y con *reduced motion* se muestran como imagen fija.
