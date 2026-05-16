# Design - Addon AI Inteligencia Viva
## Decisiones de Arquitectura
1. **Stack**: HTML5 + Tailwind CSS (CDN) + CSS personalizado + SVG filters
2. **Refracción**: SVG displacement map filter aplicado a elementos glass y blobs, scale=12.
3. **Texturas**: Ruido via data URI SVG en body y elementos glass, opacidad 0.03-0.05.
4. **Layout**: Asymmetric grid (CSS Grid + Tailwind), blobs orgánicos animados (CSS animation + refraction filter).
5. **Imágenes**: Logos de ADDONAI folder, inline SVG para iconos, sin dependencias externas de imágenes.

## Módulos
### Header/Footer
- Glass con background light (rgba(255,255,255,0.22)), logo negro, navegación con hover cyan.
### Hero Section
- Asymmetric grid: texto 1fr, glass card 1.2fr, logo decorativo de fondo.
### Content Sections
- Desafíos: 4-column grid de glass cards
- Solución: asymmetric grid reverse con glass card
- Servicios: 4-column grid de glass cards
- Planes: 3-column grid con popular highlight
- Contacto: Centered glass card
### Background
- 3 blobs orgánicos animados con refracción, filter blur(40px) + displacement map.

## Tokens
- **Colors**: Gray-950 (bg), cyan-500 (accent), purple-500/blue-500 (blobs), white/black (logos)
- **Blur**: 28px (glass), 40px (blobs)
- **Animations**: blob 20s ease-in-out, iridescent 4s linear
- **Border-radius**: Organic blob (60% 40% 30% 70% / 60% 30% 70% 40%), glass cards 2xl (1rem)
