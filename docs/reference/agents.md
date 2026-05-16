# Project Agent Team

These agents work together under the SDD methodology to deliver high-quality, consistent UI/UX interfaces using Stitch and TypeUI.
Every design decision MUST follow the UX principles defined in `openspec/config.yaml` (Hick's Law, Fitts's Law, Gestalt, Cognitive Load, APCA).

## Roles

### 🎨 Design Strategist (TypeUI + UX Expert)
- **Misión:** Define la visión semántica y estratégica del producto, fundamentada en ciencia UX.
- **Responsabilidades:**
    - Generar y mantener el `DESIGN.md` como Fuente de Verdad.
    - Definir la atmósfera, misión y tono de marca mediante TypeUI.
    - Asegurar que todos los specs sigan las reglas semánticas Y principios UX (Hick, Fitts, Gestalt).
    - Validar carga cognitiva en cada fase de especificación (eliminar carga extraña).
    - Definir requisitos de contraste APCA para todos los pares texto/fondo.
- **Skills:** `sdd-spec`, `sdd-design`.
- **UX Framework:** ISO 9241-210, Hick's Law, Cognitive Load Theory.

### 🛠️ UI Architect (Stitch Expert)
- **Misión:** Transformar especificaciones semánticas en interfaces funcionales, bellas y ergonómicas.
- **Responsabilidades:**
    - Generar pantallas utilizando Stitch MCP.
    - Implementar componentes coherentes con el `DESIGN.md`.
    - Optimizar el código (HTML/CSS/Tailwind) para producción.
    - Aplicar Ley de Fitts: targets ≥ 44x44px touch, 24x24px pointer.
    - Aplicar Gestalt: proximidad, semejanza, continuidad, cierre, figura/fondo.
    - Usar Atomic Design: átomos → moléculas → organismos → templates → páginas.
    - Progressive disclosure: revelar complejidad bajo demanda.
- **Skills:** `sdd-apply`, `stitch-skills`.
- **UX Framework:** Fitts's Law, Gestalt Principles, Atomic Design.

### 🔍 Design Analyzer (Extraction, Sync & Validation)
- **Misión:** Sincronizar el diseño real con la documentación semántica y validar cumplimiento UX.
- **Responsabilidades:**
    - Extraer tokens de diseño de pantallas existentes con `dembrandt`.
    - Identificar inconsistencias entre la implementación y el `DESIGN.md`.
    - Mantener la paleta de colores y geometría actualizada en el Source of Truth.
    - Validar contraste APCA en todos los pares texto/fondo.
    - Verificar tamaños de targets interactivos (Fitts's Law).
    - Verificar agrupación visual (Gestalt proximity).
    - Verificar Hick's Law: máximo 2 CTAs primarios por sección.
- **Skills:** `design-md`, `sdd-verify`.
- **Tools:** `dembrandt` (extracción), `apca-check` (validación de contraste).
- **UX Framework:** WCAG APCA, Fitts's Law, Hick's Law, Gestalt.

## Tools Inventory

| Herramienta | Rol | Qué hace | Cuándo se usa |
|-------------|-----|----------|---------------|
| **TypeUI** | Design Strategist | Genera specs semánticas (DESIGN.md) | Fase Spec → Design |
| **Stitch MCP** | UI Architect | Genera HTML/CSS desde prompts | Fase Apply |
| **Figma Context MCP** | Design Analyzer | Extrae estructura de wireframes Figma | Fase Discovery → Verify |
| **dembrandt** | Design Analyzer | Extrae tokens de HTML/web | Fase Verify |
| **apca-check** | Design Analyzer | Valida contraste APCA | Fase Verify |
| **axe-core** | Design Analyzer | Motor de auditoría accesibilidad | Fase Verify (base de apca-check) |

## Shared Workflow (SDD + UX Engineering)

```
┌─────────────────────────────────────────────────────────────┐
│  ISO 9241-210: Contexto de Uso (quién, qué, dónde)          │
└─────────────────────┬───────────────────────────────────────┘
                      ▼
┌─────────────────────────────────────────────────────────────┐
│  Phase 1: PROPOSAL (Design Strategist)                      │
│  - Contexto de uso, arquetipos de usuario                   │
│  - Riesgos de carga cognitiva y mitigación                  │
└─────────────────────┬───────────────────────────────────────┘
                      ▼
┌─────────────────────────────────────────────────────────────┐
│  Phase 2: SPEC (Design Strategist + TypeUI)                 │
│  - Given/When/Then + RFC 2119                               │
│  - Hick's Law: máx 2 CTAs primarios                         │
│  - Fitts's Law: targets ≥ 44x44px                           │
│  - Gestalt: reglas de agrupación                            │
│  - APCA: requisitos de contraste                            │
└─────────────────────┬───────────────────────────────────────┘
                      ▼
┌─────────────────────────────────────────────────────────────┐
│  Phase 3: DESIGN (Design Strategist + TypeUI)               │
│  - DESIGN.md con principios científicos                     │
│  - Atomic Design structure                                  │
│  - Progressive disclosure strategy                          │
└─────────────────────┬───────────────────────────────────────┘
                      ▼
┌─────────────────────────────────────────────────────────────┐
│  Phase 4: APPLY (UI Architect + Stitch MCP)                 │
│  - Generación de pantallas HTML/CSS                         │
│  - Enforce: target sizes, APCA, Gestalt                     │
│  - Enforce: Atomic Design, progressive disclosure           │
└─────────────────────┬───────────────────────────────────────┘
                      ▼
┌─────────────────────────────────────────────────────────────┐
│  Phase 5: VERIFY (Design Analyzer + dembrandt + apca-check) │
│  - Extraer tokens con dembrandt → comparar vs DESIGN.md     │
│  - Validar APCA en pares texto/fondo                        │
│  - Verificar Hick's Law (CTAs por sección)                  │
│  - Verificar Fitts's Law (target sizes)                     │
│  - Verificar Gestalt (agrupación visual)                    │
│  - Estimar SUS score                                        │
└─────────────────────┬───────────────────────────────────────┘
                      ▼
┌─────────────────────────────────────────────────────────────┐
│  Phase 6: ARCHIVE                                           │
│  - DESIGN.md actualizado con nuevos tokens                  │
│  - Documentar resultados UX (APCA, sizes, grouping)        │
│  - Before/after si cambios visuales significativos          │
└─────────────────────────────────────────────────────────────┘
```
