# DESIGN SYSTEM: "Sapphire Vault" (Apple-HIG Edition)

## Misión
Replicar la experiencia táctil y visual de macOS e iOS, priorizando la claridad, la profundidad y la jerarquía semántica.

## 1. Materiales y Vibrancia (System Materials)
| Material | CSS Implementation | Uso |
|---|---|---|
| **Ultra Thin** | `rgba(255, 255, 255, 0.45)`, `blur(20px)`, `saturate(180%)` | Overlays, NavBars |
| **Thin** | `rgba(255, 255, 255, 0.70)`, `blur(30px)`, `saturate(180%)` | Sidebars, Cards secundarias |
| **Thick** | `rgba(255, 255, 255, 0.90)`, `blur(40px)`, `saturate(150%)` | Modales, Menús principales |

## 2. Geometría (Curvatura Continua)
- **Squircle Principle**: No usar `border-radius` simples.
- **Tokens**:
  - `OUTER_RADIUS`: 32px
  - `INNER_RADIUS`: 20px (calculado como `OUTER - padding`)
  - **CSS Style**: `clip-path: inset(0 round 32px)` para simular mejor la superelipse.

## 3. Tipografía (Editorial Edge)
- **Fuente**: `-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", sans-serif`
- **Tracking**: `letter-spacing: -0.022em` (para tamaños > 20px)
- **Hierarchy**:
  - **Large Title**: 34pt, Bold, Tracking -0.04em
  - **Headline**: 17pt, Semibold, Tracking -0.022em
  - **Body**: 17pt, Regular, Tracking -0.015em

## 4. Colores (System Palette)
- **Accent**: `System Blue (#007AFF)`
- **Success**: `System Green (#34C759)`
- **Background**: `System Background (#F2F2F7)`
- **Secondary Background**: `Secondary System Background (#FFFFFF)`

## 5. Profundidad (Shadow Stack)
- **Level 1 (Cards)**: `0 1px 3px rgba(0,0,0,0.05), 0 10px 20px rgba(0,0,0,0.02)`
- **Level 2 (Modals)**: `0 15px 30px rgba(0,0,0,0.1), 0 5px 15px rgba(0,0,0,0.05)`
