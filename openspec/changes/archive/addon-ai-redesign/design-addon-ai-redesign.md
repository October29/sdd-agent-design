# Design: Addon.ai Enterprise — Rediseño UI/UX

## Arquitectura de pantallas

El rediseño se organiza en **3 pantallas principales** que el usuario recorre con scroll:

### Pantalla 1: Landing Hero
Hero de alto impacto con KPIs integrados.

**Layout:**
- Header sticky: Logo "Addon.ai" a la izquierda, nav centrado (6 links), CTA "Contáctanos" a la derecha con fondo Esmeralda
- Hero full-viewport: Fondo Azul Abismo (#1A2B3C), texto Blanco Puro centrado
  - Headline: "IA Enterprise + Software Robusto = Ventaja Sostenible"
  - Subheadline: "Construimos ecosistemas digitales con IA integrada en el corazón de tus operaciones"
  - Dual CTA: Primario (Esmeralda) "Solicita tu diagnóstico gratuito" + Secundario (outline blanco) "Conoce nuestros servicios"
  - 3 KPI cards inline: +30% optimización | 500+ horas automatizadas/mes | 99.5% uptime garantizado
- Sección de desafíos (fondo Blanco Puro): 4 pain points en grid 2x2 con iconos sutiles
- Sección de solución (fondo Gris Niebla #F4F7F9): headline + párrafo de propuesta de valor

### Pantalla 2: Servicios y Casos
El cuerpo principal de la propuesta de valor.

**Layout:**
- Pilares (fondo Blanco Puro): 3 cards horizontales con números grandes (01, 02, 03) en Azul Abismo
  - 01 Software & Modernización
  - 02 Data & MLOps
  - 03 AI Solutions
  - Cada card: número grande, título, descripción 2 líneas, tags de tecnología
- Quick Wins: 2 cards lado a lado con badges "2 SEMANAS" e "INMEDIATO" en Carmesí
- Servicios (fondo Gris Niebla): 4 tarjetas (Discovery, Build, Analyze, Operate) en grid 2x2
  - Build destaca con borde Esmeralda sutil
  - Cada tarjeta: nombre, descripción corta, entregables (bullets), CTA
- Casos de éxito (fondo Blanco Puro): 3 cards horizontales
  - Cada caso: cliente logo placeholder, problema → solución → métrica (Esmeralda)
  - Tags: Computer Vision, Logística, Agentes IA

### Pantalla 3: Planes y Contacto
Cierre de conversión.

**Layout:**
- Ventaja vs Big Four: Tabla comparativa simplificada (Addon.ai vs Big Four) en 4 filas
  - Addon.ai destacado con fondo Esmeralda sutil
- Planes (fondo Gris Niebla): 3 columnas de pricing
  - F1 Surgical Strike ($15-50k, 4-wk MVP)
  - F2 Hybrid PLG ($500-30k) — **destacado** con borde Esmeralda y badge "Popular"
  - F3 Managed Partner ($5-50k/mo)
  - Cada plan: nombre, precio, duración, 4-5 entregables, CTA
- Impacto SDGs: 3 métricas inline con iconos (+30% SDG 9, 500+ SDG 8, -35% SDG 12)
- Modelo de trabajo: 4 pasos numerados con flechas de progreso (Discovery → Agile → Managed → Transfer)
- CTA final (fondo Azul Abismo): "La transformación digital apenas comienza" + botón Esmeralda
- Footer (fondo #0D1B2A): 3 columnas — servicios, sectores, contacto + redes sociales

## Estrategia Tailwind

| Elemento | Clase Tailwind |
|---|---|
| Fondo hero principal | `bg-[#1A2B3C]` |
| Fondo secciones alternas | `bg-[#F4F7F9]` |
| Fondo footer | `bg-[#0D1B2A]` |
| CTA primario | `bg-[#10B981] text-white hover:bg-[#059669]` |
| CTA secundario | `border border-white text-white hover:bg-white/10` |
| Card destacada | `ring-2 ring-[#10B981]/50` |
| Métrica positiva | `text-[#10B981] font-semibold` |
| Alerta/urgencia | `text-[#EF4444]` |
| Bordes cards | `rounded-xl` (12px) |
| Sombras cards | `shadow-sm hover:shadow-md transition-shadow` |
| Tipografía | `font-sans` (Inter/Geist via CDN) |
| Header sticky | `sticky top-0 z-50 backdrop-blur bg-[#1A2B3C]/90` |

## Decisiones de diseño

1. **Reducir de 11 a 7 secciones visuales**: Agrupamos desafíos+solución en el hero, quick wins con servicios, impacto con planes. Menos scroll = más conversión.
2. **CTA único dominante**: "Solicita tu diagnóstico gratuito" es el CTA principal repetido 3 veces (hero, mitad, final). El resto son secundarios.
3. **Esmeralda como color de conversión**: Todos los botones de acción usan Esmeralda (#10B981) — el usuario asocia verde con "adelante/positivo".
4. **KPIs siempre visibles**: Los 3 números clave aparecen en el hero y se repiten en casos/impacto. Data-driven = credibilidad.
5. **Comparativa directa con Big Four**: Tabla simple que muestra por qué Addon.ai es mejor opción. Transparencia = confianza.
