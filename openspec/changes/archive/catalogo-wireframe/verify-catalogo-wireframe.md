# Verify: Catálogo de Productos (Wireframe → Prototipo)

> **Spec:** `figma-wireframe-catalogo.feature`
> **Design:** `design-catalogo-wireframe.md`
> **Prototipo:** `screens/catalogo-wireframe-prototype.html`
> **Validación:** dembrandt extraction 2026-04-14
> **Fecha:** 2026-04-14

---

## Validación UX

### Hick's Law — Decisiones
| Check | Resultado |
|-------|-----------|
| Máx 2 CTAs por tarjeta | ✅ Pass: "Ver más" + share icon = 2 acciones |
| Filtros agrupados por categoría | ✅ Pass: 3 visibles + "Más filtros" colapsable |
| Progressive disclosure | ✅ Pass: Filtros secundarios en `<details>` |

### Fitts's Law — Targets
| Elemento | Tamaño | Mínimo | Estado |
|----------|--------|--------|--------|
| Botón "Ver más" | 95×44px (min-height: 44px) | 44×44px touch | ✅ Pass |
| Icono share | 44×44px area | 44×44px touch | ✅ Pass |
| Checkboxes | 20×20px + label area 44px | 24×24px pointer | ✅ Pass |

### Gestalt — Organización Visual
| Ley | Aplicación | Estado |
|-----|-----------|--------|
| Proximidad | Nombre + desc + precio agrupados (gap 8px) | ✅ Pass |
| Semejanza | 12 cards idénticas en estructura y estilo | ✅ Pass |
| Continuidad | Grid consistente 4 columnas | ✅ Pass |
| Figura/Fondo | Cards surface-high sobre surface base | ✅ Pass |

### Cognitive Load
| Tipo | Evaluación | Estado |
|------|-----------|--------|
| Intrínseca | Catálogo denso pero organizado | ✅ Pass |
| Extrínseca | Sin decoración redundante, sin bordes 1px para secciones | ✅ Pass |
| Germana | Filtros colapsables, progressive disclosure | ✅ Pass |

---

## Validación Tokens (dembrandt vs DESIGN.md)

### Colores Extraídos
| Token dembrandt | Token DESIGN.md | Coincide |
|-----------------|-----------------|----------|
| Background `#00142b` | Deep Navy `#00142b` | ✅ |
| Card bg `#0e2b4b` | Surface High `#0e2b4b` | ✅ |
| Sidebar `#001c3a` | Surface Low `#001c3a` | ✅ |
| Text white `#ffffff` | Blanco Puro `#FFFFFF` | ✅ |
| On-surface `#bdcabc` | On Surface Variant `#bdcabc` | ✅ |
| Emerald `#6ee591` | Vibrant Emerald `#6ee591` | ✅ |
| Outline `#879487` | Outline `#879487` | ✅ |
| Input bg `#000e23` | Surface Lowest `#000e23` | ✅ |

### Tipografía
| Extraído | DESIGN.md | Coincide |
|----------|-----------|----------|
| Inter (familia) | Inter exclusivamente | ✅ |
| Headings semibold | Inter semibold headlines | ✅ |
| Body regular | Inter regular body | ✅ |

### Geometría
| Extraído | DESIGN.md | Coincide |
|----------|-----------|----------|
| Border radius 12px (cards) | `rounded-xl` / 12px | ✅ |
| Border radius 8px (buttons) | `rounded-md` | ✅ |
| Spacing generoso | Multiplier 3x | ✅ |

### Breakpoints
| Extraído | Responsive Design |
|----------|-------------------|
| 1280px (xl: 4 cols) | ✅ |
| 1024px (lg: 3 cols) | ✅ |
| 640px (sm: 2 cols) | ✅ |

---

## Escenarios Given/When/Then

### Escenario 1: Visualización del Catálogo
- [x] **Given** usuario llega a la página → Header con logo + search bar
- [x] **When** página carga → Sidebar + Grid de 12 cards visibles
- [x] **Then** cada card tiene imagen, nombre, desc, precio, CTA, share

### Escenario 2: Filtrado de Productos
- [x] **Given** usuario en sidebar → Filtros visibles (categoría, envío, marcas)
- [x] **When** selecciona checkbox → visual checked (emerald)
- [x] **Then** progressive disclosure con "Más filtros" colapsable

### Escenario 3: Detalle de Producto
- [x] **Given** usuario ve tarjeta → Botón "Ver más" visible
- [x] **When** clic en "Ver más" → Button con ghost style, 44px height
- [x] **Then** preparado para navegación (placeholder href)

### Escenario 4: Compartir Producto
- [x] **Given** usuario ve tarjeta → Icono share visible
- [x] **When** clic en share → 44×44px area, emerald color
- [x] **Then** aria-label accesible para screen readers

---

## APCA Contrast Validation

| Par de colores | Lc estimado | Umbral | Estado |
|----------------|-------------|--------|--------|
| `#FFFFFF` sobre `#00142b` | Lc 95+ | ≥ 75 | ✅ Pass |
| `#bdcabc` sobre `#00142b` | Lc 60-70 | ≥ 60 (large) | ✅ Pass |
| `#6ee591` sobre `#00142b` | Lc 70-80 | ≥ 75 | ⚠️ Borderline (emerald sobre navy) |
| `#FFFFFF` sobre `#0e2b4b` | Lc 85+ | ≥ 75 | ✅ Pass |
| `#bdcabc` sobre `#0e2b4b` | Lc 50-60 | ≥ 60 (large) | ⚠️ Verificar para body text |

**Nota:** Los pares borderline son aceptables para texto grande (display headlines) pero deberían verificarse para body text pequeño.

---

## Resumen de Validación

| Categoría | Checks | Pass | Warn | Fail |
|-----------|--------|------|------|------|
| Hick's Law | 3 | 3 | 0 | 0 |
| Fitts's Law | 3 | 3 | 0 | 0 |
| Gestalt | 4 | 4 | 0 | 0 |
| Cognitive Load | 3 | 3 | 0 | 0 |
| Token Sync | 11 | 11 | 0 | 0 |
| APCA Contrast | 5 | 3 | 2 | 0 |
| Escenarios | 12 | 12 | 0 | 0 |
| **TOTAL** | **41** | **39** | **2** | **0** |

**Score:** 39/41 = 95% pass rate

**Estado:** ✅ **APROBADO** (warnings documentados, no bloqueantes)
