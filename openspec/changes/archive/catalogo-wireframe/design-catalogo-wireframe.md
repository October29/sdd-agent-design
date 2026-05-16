# Design: Catálogo de Productos (Wireframe → Prototipo)

> **Spec:** `figma-wireframe-catalogo.feature`
> **DESIGN.md:** "The Sovereign Vault" / Emerald Ledger
> **Fuente:** Wireframe Figma `PsN5rfS9FKwUydQW6KISg8`
> **Fecha:** 2026-04-14

---

## Arquitectura del Layout

### Estructura
```
Page (Deep Navy #00142b)
├── Header/Top Bar (Surface Low #001c3a)
│   ├── Logo / Brand
│   └── Search bar (opcional)
├── Main Content (flex, gap-8)
│   ├── Sidebar (w-64, Surface Low #001c3a)
│   │   ├── "Filtro" heading (Inter 1.75rem semibold, white)
│   │   ├── Categoría group
│   │   │   ├── ☑ Parametro (emerald active)
│   │   │   ├── ☐ Envío gratis
│   │   │   ├── ☐ Marcas
│   │   │   └── ☐ Parametros (x7)
│   │   ├── Divider (outline-variant 15%)
│   │   ├── Rango de precio
│   │   │   ├── $0 — $0 (range slider)
│   │   └── Divider (outline-variant 15%)
│   └── Product Grid (flex-1, grid 4 cols, gap-8)
│       └── Card x12 (Surface High #0e2b4b, rounded-xl)
│           ├── Image placeholder (glassmorphism overlay)
│           ├── Nombre_producto (white, Inter semibold)
│           ├── Descripcion_producto (on-surface-variant)
│           ├── $ 10.000 COP (emerald, display)
│           ├── [Ver más] (secondary ghost button)
│           └── [share icon] (tertiary, emerald)
```

## Decisiones de Diseño

### Layout
- **Sidebar fijo a la izquierda** (w-64 = 256px) — el wireframe lo muestra claramente separado
- **Grid de productos** con `grid-cols-4` en desktop (202px × 4 ≈ 808px + gaps)
- **Responsive:** 4 cols → 2 cols (tablet) → 1 col (mobile)

### Cards de Producto
- **Sin bordes 1px** (regla DESIGN.md) → profundidad por tonal stacking
- **Background:** `surface-high` (`#0e2b4b`) sobre `surface` base (`#00142b`)
- **Border radius:** `rounded-xl` (12px)
- **Hover:** transición 200ms cubic-bezier(0.4, 0, 0.2, 1) → glass effect
- **Imagen placeholder:** 202x180px con overlay gradiente sutil

### Sidebar Filtros
- **Background:** `surface-low` (`#001c3a`) — un tono más claro que el fondo base
- **Checkboxes:** Emerald `#6ee591` cuando están activos
- **Dividers:** `outline-variant` a 15% opacidad (ghost border, no sólido)
- **Range slider:** Thumb emerald, track surface-lowest

### Tipografía
| Elemento | Token | Aplicación |
|----------|-------|-----------|
| Sidebar heading | Inter 1.75rem semibold, white | "Filtro", "Categoria" |
| Filter labels | Inter 0.875rem regular, `#bdcabc` | Nombres de filtros |
| Product name | Inter 1.25rem semibold, white | "Nombre_producto" |
| Product desc | Inter 0.875rem regular, `#bdcabc` | "Descripcion_producto" |
| Product price | Inter 1.5rem semibold, emerald `#6ee591` | "$ 10.000 COP" |
| Button text | Inter 0.875rem regular, white | "Ver más" |

### Botones
- **"Ver más":** Secondary ghost — borde `outline` 20% opacidad, texto blanco, `rounded-md`
- **Share icon:** Tertiary — sin fondo, color emerald, 44x44px área clic (Fitts's Law)

### UX Laws Aplicadas
- **Hick's Law:** Solo 2 acciones por card (Ver más + share). Filtros agrupados por categoría.
- **Fitts's Law:** Botón "Ver más" mínimo 44px altura. Icono share 44x44px área clic.
- **Gestalt:** Cards idénticas (semejanza), info agrupada ≤ 8px (proximidad), grid consistente (continuidad).
- **Cognitive Load:** Sin decoración redundante. Filtros colapsables (progressive disclosure).
