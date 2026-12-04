# SoloLab · Renato Cortez

Web del gran sorteo de guitarras de SoloLab. Sitio estático en **HTML, CSS y JavaScript puro**: sin frameworks, sin build y sin dependencias.

Diseño y contenido: `SoloLab/entrega-claude-code/GUIA-DISENO.md` (fuente de verdad) y `referencia/`.

## Estructura

```
index.html
css/styles.css    variables · base · tipografías globales · layout · componentes · secciones · responsive
js/main.js        menú activo según la sección y menú lateral (≤1280)
assets/img/       webp 4:5 de Renato y de los premios (varios anchos, con srcset)
assets/svg/       logo y firma
assets/og/        og-image.jpg y miniatura-video.jpg
assets/favicon/   favicon.svg, favicon.ico y apple-touch-icon.png
```

## Íconos

WhatsApp y Facebook: [Phosphor Icons](https://phosphoricons.com) (MIT), peso regular, en línea en el HTML. El resto son íconos de trazo propios del diseño.

## Ver en local

Abre `index.html` en el navegador, o usa Live Server en VS Code.

## Pendientes de contenido

- Enlace del video de presentación (hoy: canal de YouTube).
- Bases oficiales, autorizaciones, política de privacidad y términos.
- Dominio final (`og:url`, `canonical`, `og:image` absoluta).
