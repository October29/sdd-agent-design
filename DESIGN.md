# DESIGN.md — Semantic Engineering Framework
# Source of Truth para todos los proyectos de este workspace.

> **Mandato:** Este no es un manual de marca estático.
> Es un framework de reglas de ingeniería estética.
> La paleta y atmósfera de cada proyecto DEBEN derivar del contexto detectado en `sdd-explore`.

---

## 1. El Proceso de Exploración Visual (Anti-Encasillamiento)

Antes de generar cualquier UI, el agente debe:

1. **Investigar el Contexto** — ¿Es una herramienta de precisión (Fintech), creatividad (GenUI) o gestión (SaaS)?
2. **Definir la Atmósfera** — No elegir un color, sino una *sensación* (ej: "Transparencia Cristalina", "Autoridad Oscura", "Energía Vibrante").
3. **Seleccionar la Paleta por Contraste** — Usar APCA para elegir colores que *funcionen*, no que solo "se vean bien".

---

## 2. Reglas de Ingeniería Estética (Innegociables)

*Aplican sea cual sea el vault o proyecto.*

### A. Jerarquía Tonal (Tonal Stacking)
- **Nunca usar bordes de 1px** para separar secciones — usar capas de color.
- Profundidad mediante: `Background` → `Surface Low` → `Surface High`.
- Contraste entre capas: perceptible pero sutil (∆ Lc 10–15).

### B. Contraste Perceptual (APCA)
- **Texto crítico / body (16px+):** Lc ≥ 75
- **Texto grande (18pt+):** Lc ≥ 60
- **Iconos / texto informativo:** Lc ≥ 45
- **Acción primaria:** Lc ≥ 60 sobre fondo, mayor saturación visible que cualquier otro elemento.
- Validar siempre con `apca-check` — no solo WCAG 2.1 ratios.

### C. Geometría Semántica
- **Rounding** definido por atmósfera:
  - 0–4px → Rigidez técnica / data-heavy
  - 8–12px → Balance neutro / SaaS
  - 16–24px → Accesibilidad / consumer apps
  - 9999px (pill) → CTAs de alta energía
- **Spacing:** Escala base 8px. El whitespace es jerarquía, no vacío.
- **Touch targets:** Mínimo 44×44px (táctil) / 24×24px (pointer).

### D. Tipografía
- Nunca usar solo Inter — combinar con una tipografía de display si el proyecto lo permite.
- Jerarquía mínima: headline ≥ 3× tamaño de body.
- `letter-spacing`: negativo para tamaños > 24px (−0.02em a −0.04em).
- `line-height`: 1.5–1.6 para body; 1.1–1.2 para headlines.

### E. Animación
- Solo animar `transform` y `opacity` (GPU-first).
- UI animations < 300ms; usar `ease-out` al entrar, `ease-in-out` para transiciones de estado.
- Nunca usar `ease-in` en UI — se siente lento.
- `prefers-reduced-motion`: siempre respetar.

---

## 3. Token Template por Proyecto

Cuando se inicia un nuevo proyecto, el agente (vía `sdd-explore` o `stitch-design`) DEBE completar este bloque y guardarlo como sección 4 de este archivo o como `docs/design-systems/{nombre-proyecto}.md`:

```markdown
## Tokens: {NOMBRE_PROYECTO}

### Atmósfera
- **Vibe:** {una frase evocadora, ej: "Autoridad Oscura con Claridad Cristalina"}
- **Rounding:** {valor px} → {razón semántica}
- **Motion:** {estilo de animación, ej: "Spring suave, ease-out 200ms"}

### Paleta
| Rol | Nombre Descriptivo | Hex | Lc sobre fondo |
|-----|--------------------|-----|----------------|
| Background | | #______ | — |
| Surface Low | | #______ | ∆ Lc __ vs BG |
| Surface High | | #______ | ∆ Lc __ vs BG |
| Text Primary | | #______ | Lc __ |
| Text Secondary | | #______ | Lc __ |
| Accent / CTA | | #______ | Lc __ |
| Success | | #______ | Lc __ |
| Warning | | #______ | Lc __ |
| Danger | | #______ | Lc __ |

### Tipografía
- **Display:** {fuente} — {tamaño}, {weight}, tracking {valor}
- **Headline:** {fuente} — {tamaño}, {weight}
- **Body:** {fuente} — {tamaño}, line-height {valor}
- **Label / Caption:** {fuente} — {tamaño}, {weight}

### Spacing Scale (base 8px)
| Token | Valor |
|-------|-------|
| xs | 4px |
| sm | 8px |
| md | 16px |
| lg | 24px |
| xl | 32px |
| 2xl | 48px |
| 3xl | 64px |

### Shadows
- **Level 1 (Cards):** `{valor css}`
- **Level 2 (Modals):** `{valor css}`
- **Level 3 (Dropdowns):** `{valor css}`
```

---

## 4. Vaults de Referencia (Inspiración, no Limitación)

El agente PUEDE partir de estos o crear uno nuevo desde cero según el spec:

| Vault | Paleta | Atmósfera | Casos de uso |
|-------|--------|-----------|--------------|
| **Emerald Ledger** | Deep Navy + Vibrant Emerald | Confianza institucional | Fintech, dashboards, admin |
| **Sapphire Vault** | Dark Matter + Electric Sapphire | Precisión técnica | Data-heavy, dev tools, APIs |
| **Quartz Light** | Pure White + Soft Grey + Indigo | Claridad productiva | SaaS, B2B, productividad |
| **Obsidian Night** | Pure Black + Amber Gold | Drama / editorial | Portfolios, entertainment |
| **NeoTokyo Night** | Dark Matter + Electric Cyan | Inmersión futurista | Herramientas creativas, cyberpunk |
| *(nuevo)* | A definir en `sdd-explore` | A definir | — |

Ver tokens completos en `docs/design-systems/`.

---

## 5. Validación UX Científica

Antes de aprobar cualquier diseño, verificar:

| Ley | Chequeo |
|-----|---------|
| **Hick** | Máximo 2 CTAs primarias visibles por sección |
| **Fitts** | Todo target interactivo ≥ 44×44px táctil |
| **Gestalt** | Elementos relacionados: separación ≤ 8px; grupos: ≥ 24px entre ellos |
| **Carga Cognitiva** | Sin texto redundante; complejidad revelada con progressive disclosure |
| **APCA** | Validar cada par texto/fondo con `npx apca-check` |

---

## 6. Accesibilidad (Pilar de Inclusión)

### Do ✅
- HTML semántico nativo (`<button>`, `<nav>`, `<main>`, `<dialog>`).
- Estado de foco visible (contraste ≥ 3:1 con el entorno).
- `aria-busy` en procesos largos.
- Indicadores de error con icono + texto (nunca solo color rojo).

### Don't ❌
- `outline: none` sin alternativa de foco.
- Placeholders como sustituto de `<label>`.
- Fuentes decorativas que rompan la legibilidad.
- Depender solo del color para transmitir información.

---

## 7. Firma de Auditoría

Todo componente generado DEBE pasar antes de considerarse "Completo":

```bash
./scripts/check-a11y.sh [ruta-del-build]
```

El CI no debe hacer merge si este script retorna código distinto de 0.
