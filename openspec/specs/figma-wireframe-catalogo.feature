# Spec: Figma Wireframe → Prototipo Funcional (Catálogo de Productos)

> **Fuente:** Wireframe Figma `PsN5rfS9FKwUydQW6KISg8` (shop)
> **Fecha:** 2026-04-14
> **Aplica DESIGN.md:** "The Sovereign Vault" / Emerald Ledger

---

## Contexto de Uso (ISO 9241-210)

**Usuario:** Navegador de catálogo de productos, posiblemente B2B o B2C.
**Tarea principal:** Explorar productos, filtrar por categorías/parámetros, ver detalles y compartir.
**Entorno:** Desktop primero (wireframe 1440px ancho), potencialmente responsive.

---

## Estructura Extraída del Wireframe

El wireframe de Figma contiene:
1. **Sidebar de filtros** (izquierda) con categorías, checkboxes, slider de precio
2. **Grid de 12 tarjetas de producto** (202x212px cada una)
3. **Sección superior** (563x184px) — posiblemente header/hero

---

## Escenarios Given/When/Then

### Escenario 1: Visualización del Catálogo
**Given** que el usuario llega a la página de catálogo
**When** la página carga
**Then** debe ver:
- Un sidebar de filtros a la izquierda con categorías y opciones
- Un grid de productos con 12 tarjetas visibles
- Cada tarjeta con: imagen placeholder, nombre, descripción, precio y CTA "Ver más"

### Escenario 2: Filtrado de Productos
**Given** que el usuario está en el sidebar de filtros
**When** selecciona una categoría o checkbox
**Then** el grid de productos se actualiza mostrando solo los resultados filtrados

### Escenario 3: Detalle de Producto
**Given** que el usuario ve una tarjeta de producto
**When** hace clic en "Ver más"
**Then** navega al detalle del producto

### Escenario 4: Compartir Producto
**Given** que el usuario ve una tarjeta de producto
**When** hace clic en el icono de compartir
**Then** puede compartir el enlace al producto

---

## Reglas UX Obligarias

### Hick's Law — Decisiones
- [x] Máximo 2 CTAs primarios por tarjeta: "Ver más" (secundario) + compartir (icono)
- [x] Filtros agrupados por categoría (progressive disclosure: secciones colapsables)
- [x] Navegación clara: sidebar → grid → detalle

### Fitts's Law — Targets
- [x] Botón "Ver más" mínimo 95x25px → **AMPLIAR a mínimo 44px altura para touch**
- [x] Icono compartir 24x24px → **AMPLIAR a mínimo 44x44px area clic**
- [x] Checkboxes del sidebar area clic ≥ 24x24px

### Gestalt — Organización Visual
- **Proximidad:** Nombre + descripción + precio agrupados en tarjeta (gap ≤ 8px entre relacionados)
- **Semejanza:** Todas las tarjetas comparten estructura y estilo
- **Figura/Fondo:** Cards con surface-high sobre surface base (tonal stacking del DESIGN.md)
- **Continuidad:** Grid consistente, alineación horizontal

### Cognitive Load
- **Intrínseca:** Catálogo de productos es inherentemente denso → organizar, no reducir
- **Extrínseca:** Sin decoración redundante, sin bordes 1px (regla del DESIGN.md)
- **Germana:** Filtros revelan complejidad bajo demanda (colapsables)

### APCA — Contraste
- Blanco `#FFFFFF` sobre Deep Navy `#00142b`: Lc ≥ 75 ✅
- Emerald `#6ee591` para CTAs y acentos
- On Surface Variant `#bdcabc` para texto secundario

---

## Mapeo Wireframe → DESIGN.md Tokens

| Elemento Wireframe | Token DESIGN.md | Aplicación |
|-------------------|-----------------|------------|
| Fondo página | `surface` `#00142b` | Background general |
| Sidebar filtros | `surface-low` `#001c3a` | Sección lateral |
| Cards producto | `surface-high` `#0e2b4b` | Cards elevadas |
| Imagen placeholder | Glassmorphism 60% + blur 20px | Overlay sobre imagen |
| Nombre producto | Blanco `#FFFFFF`, Inter 1.75rem semibold | Headline card |
| Descripción | `on-surface-variant` `#bdcabc`, Inter 0.875rem | Body card |
| Precio | Emerald `#6ee591`, Inter display | KPI card |
| Botón "Ver más" | Secondary ghost, borde `outline` 20%, texto blanco | CTA secundario |
| Icono compartir | Tertiary, texto emerald | Acción baja |
| Checkboxes activos | Emerald `#6ee591` | Focus/active state |
| Divider sidebar | `outline-variant` 15% opacidad (ghost border) | Separación sutil |
| Border radius cards | `rounded-xl` / 12px | Geometría consistente |
| Hover cards | Transición 200ms cubic-bezier, solid → glass | Microinteracción |

---

## Estructura HTML Esperada

```
┌─────────────────────────────────────────────────────┐
│  HEADER (top_bar del wireframe)                     │
│  - Background: Deep Navy                            │
│  - Posible logo + navegación                        │
├──────────────┬──────────────────────────────────────┤
│  SIDEBAR     │  PRODUCT GRID                        │
│  (filtros)   │  ┌──────┐ ┌──────┐ ┌──────┐         │
│              │  │Card  │ │Card  │ │Card  │         │
│  Filtro      │  │      │ │      │ │      │         │
│  Categoria   │  └──────┘ └──────┘ └──────┘         │
│  ☑ Parametro │  ┌──────┐ ┌──────┐ ┌──────┐         │
│  ☐ Envío     │  │Card  │ │Card  │ │Card  │         │
│  ☐ Marcas    │  │      │ │      │ │      │         │
│  Rango $     │  └──────┘ └──────┘ └──────┘         │
│              │  ... (12 cards total)                │
│              │                                       │
└──────────────┴──────────────────────────────────────┘
```

---

## Validación UX Pre-Merge

- [ ] Hick's Law: Máximo 2 acciones por tarjeta (Ver más + compartir)
- [ ] Fitts's Law: Todos los targets ≥ 44x44px (touch-safe)
- [ ] Gestalt Proximidad: Info del producto agrupada (≤ 8px gap interno)
- [ ] Gestalt Semejanza: Todas las cards mismo estilo
- [ ] APCA: Texto blanco sobre navy pasa Lc ≥ 75
- [ ] No bordes 1px sólidos (regla del DESIGN.md)
- [ ] Spacing generoso (multiplier 3x del scale base)
- [ ] Hover states con glassmorphism transition
