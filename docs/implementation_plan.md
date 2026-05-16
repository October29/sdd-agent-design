# Integración del Flujo DT → SDD: Escalonamiento Temporal

## Qué resuelve este cambio

El diagrama `escalonamiento_temporal_dt_sdd.svg` describe un flujo de 3 capas que opera con un **desfase de medio ciclo**:

```
CAPA DT (Design Thinking):
  T1: Empatizar (Personas)  →  T2: Definir (Problema)  →  T3: Idear (Variantes)
  T4: Prototipar (User flows) →  T5: Probar (Usabilidad)  →  T6: Iterar (Rediseño)

CAPA SDD (Spec-Driven Development) — desfasado T+1:
  T1: —(vacío)—  →  T2: Contexto (Actores)  →  T3: Lógica (Tokens·clases)
  T4: Composición (Módulos)  →  T5: Dinámica (Estados)  →  T6: Verificación (QA·trazab.)

CAPA DEV (Implementación) — desfasado T+2:
  T1-T2: —(vacío)—  →  T3: Sprint T3 (Impl. contexto)  →  T4: Sprint T4 (Impl. lógica)
  T5: Sprint T5 (Impl. componentes)  →  T6: QA · Entrega (Artefacto)

Regla clave:
  · DT(T1) habilita SDD(T2) habilita Dev(T3)
  · DT probar (T5) ≡ SDD verificación (T6) — la misma actividad desde dos perspectivas
  · Dev SIEMPRE trabaja sobre SDD ya validado: nunca sobre diseño sin formalizar
```

**Hoy el proceso** va directo del prompt → explore → propose → spec → design → tasks → apply → verify → archive, **sin** el gate de Design Thinking ni el escalonamiento temporal.

**Lo que queremos** es que cada etapa DT complete primero y *habilite* la vista SDD correspondiente, y que dev solo actúe sobre SDD ya validado.

---

## Diseño del nuevo flujo completo

### Mapa de etapas DT ↔ SDD existentes

| T | DT stage       | Artefacto DT | SDD stage habilitada | Skill SDD actual       | Dev sprint |
|---|----------------|--------------|----------------------|------------------------|------------|
| 1 | Empatizar       | Personas     | —                    | *(vacío)*              | —          |
| 2 | Definir         | Problema     | Contexto / Actores   | `sdd-explore`          | —          |
| 3 | Idear           | Variantes    | Lógica / Tokens      | `sdd-spec` + `sdd-design` | Sprint T3  |
| 4 | Prototipar      | User flows   | Composición / Módulos| `sdd-tasks`            | Sprint T4  |
| 5 | Probar          | Usabilidad   | Dinámica / Estados   | `sdd-apply`            | Sprint T5  |
| 6 | Iterar/Verificar| Rediseño     | Verificación QA      | `sdd-verify`+`sdd-archive` | QA·Entrega |

---

## Cambios propuestos

### 1. Nuevo skill: `sdd-empatizar` (T1 — gate de entrada)

**Archivo**: `.agents/skills/sdd-empatizar/SKILL.md`

Ejecuta la etapa de Design Thinking "Empatizar":
- Recibe el **prompt del usuario** en crudo
- Genera artefacto `empathy-map.md`:
  - Usuarios / Personas (quién, contexto, tareas)
  - Pain points detectados
  - Insights clave
  - HMW (How Might We) — pregunta de diseño
- **Gate de habilitación**: Solo cuando el empathy map está completo, habilita `sdd-explore` (T2 / Contexto).
- **Sin este paso, el flujo NO puede avanzar**.

---

### 2. Modificar `sdd-explore` → añadir contexto DT al retrieve

Actualmente lee `sdd-init/{project}` y specs. Debe **también leer** `sdd/{change-name}/empathy-map` para nutrir el Contexto SDD (Actores) con las personas y HMW del DT.

**Cambio en `sdd-explore/SKILL.md`**: Sección "Retrieving Context" añade:
```
- Read sdd/{change-name}/empathy-map (required if DT mode active)
  Use personas and HMW to frame the "Affected Areas" and "Current State"
```

---

### 3. Nuevo skill: `sdd-idear` (T3 — Idear → Lógica/Tokens)

**Archivo**: `.agents/skills/sdd-idear/SKILL.md`

Ejecuta la etapa "Idear" de DT antes de `sdd-spec`:
- Lee `sdd/{change-name}/explore` (Contexto SDD)
- Genera `ideation.md`:
  - Variantes de solución (mínimo 3)
  - Criterios de selección (viabilidad, impacto, esfuerzo)
  - Variante seleccionada + justificación
  - Primeros tokens de diseño candidatos
- **Gate**: Habilita `sdd-spec` + `sdd-design` (Lógica/Tokens).

---

### 4. Nuevo skill: `sdd-prototipar` (T4 — Prototipar → Composición/Módulos)

**Archivo**: `.agents/skills/sdd-prototipar/SKILL.md`

Ejecuta "Prototipar" antes de `sdd-tasks`:
- Lee `sdd/{change-name}/spec` + `sdd/{change-name}/design`
- Genera `prototype.md`:
  - User flows (texto o ASCII)
  - Mapa de componentes / módulos
  - Wireframe textual por pantalla (si aplica)
  - Checklist de interacciones clave
- **Gate**: Habilita `sdd-tasks` (Composición/Módulos).
- Opcionalmente dispara `stitch-design` para generar pantallas visuales.

---

### 5. Nuevo skill: `sdd-probar` (T5 — Probar ≡ Dinámica/Estados)

**Archivo**: `.agents/skills/sdd-probar/SKILL.md`

Etapa "Probar" de DT — **equivalente** a la vista SDD "Dinámica/Estados":
- Lee `prototype.md` + `sdd/{change-name}/tasks`
- Genera `usability-test.md`:
  - Escenarios de prueba de usabilidad (basados en User flows)
  - Estados del sistema a validar (happy path, error, vacío, carga)
  - Criterios de aceptación de UX
  - Resultado de prueba (pass/fail por escenario)
- **EQUIVALENTE a**: `sdd-apply` ejecuta implementación + `sdd-verify` valida estados.
- Alimenta directamente la matriz de compliance de `sdd-verify`.

---

### 6. Nuevo skill: `sdd-iterar` (T6 — Iterar → Verificación/Rediseño)

**Archivo**: `.agents/skills/sdd-iterar/SKILL.md`

Cierra el ciclo con la perspectiva DT de "Iterar":
- Lee `sdd/{change-name}/verify-report`
- Genera `iteration-brief.md`:
  - Hallazgos críticos de usabilidad
  - Decisión: archivar ✅ | re-iterar 🔄 | escalar ⚠️
  - Si re-itera: instrucciones para el siguiente ciclo (qué etapa DT retomar)
- **Gate final**: Solo si decisión = archivar → dispara `sdd-archive`.

---

### 7. Nuevo orchestrator skill: `sdd-dt-flow` (orquestador del flujo completo)

**Archivo**: `.agents/skills/sdd-dt-flow/SKILL.md`

Skill maestro que orquesta el flujo completo de 6 tiempos:

```
Prompt usuario
  └─ T1: sdd-empatizar    → empathy-map.md
  └─ T2: sdd-explore      + empathy-map → explore.md (Contexto)
  └─ T3: sdd-idear        → ideation.md
       → sdd-spec         → specs/
       → sdd-design       → design.md
  └─ T4: sdd-prototipar   → prototype.md
       → sdd-tasks        → tasks.md
  └─ T5: sdd-probar       → usability-test.md
       → sdd-apply        → código
       → sdd-verify       → verify-report.md
  └─ T6: sdd-iterar       → iteration-brief.md
       → sdd-archive      → artefacto final archivado
```

Incluye:
- Validación de gates (no se puede avanzar sin el artefacto del paso anterior)
- Soporte para modo parcial (entrar en cualquier T si ya existen artefactos previos)
- Desfase explícito: DT completo → SDD habilitado → Dev ejecuta
- Integración con `stitch-design` en T4 (opcional)

---

### 8. Actualizar `openspec/config.yaml`

Añadir fase `dt` en `rules.tasks`:
```yaml
  dt_flow:
    - T1 Empatizar MUST produce empathy-map before Explore starts
    - T3 Idear MUST produce ideation before Spec/Design starts
    - T4 Prototipar MUST produce prototype before Tasks starts
    - T5 Probar scenarios MUST feed sdd-verify compliance matrix
    - T6 Iterar decides archive or re-cycle
    - Dev sprint NEVER starts without validated SDD artifact
```

---

## Archivos a crear / modificar

### [NEW] `.agents/skills/sdd-empatizar/SKILL.md`
### [NEW] `.agents/skills/sdd-idear/SKILL.md`
### [NEW] `.agents/skills/sdd-prototipar/SKILL.md`
### [NEW] `.agents/skills/sdd-probar/SKILL.md`
### [NEW] `.agents/skills/sdd-iterar/SKILL.md`
### [NEW] `.agents/skills/sdd-dt-flow/SKILL.md`
### [MODIFY] `.agents/skills/sdd-explore/SKILL.md` — leer empathy-map en retrieve
### [MODIFY] `openspec/config.yaml` — añadir `dt_flow` rules

---

## Open Questions

> [!IMPORTANT]
> **¿El flujo DT es siempre obligatorio o puede bypassearse?**
> El diagrama muestra que el flujo completo va de T1 a T6. ¿Quieres mantener la opción de entrar en T2 directamente (sin empatizar) para cambios técnicos pequeños donde el DT no aplica? O ¿toda petición debe pasar por el gate de Empatizar?

> [!IMPORTANT]
> **¿`sdd-prototipar` debe disparar `stitch-design` automáticamente?**
> El diagrama muestra "Prototipar → User flows". ¿El prototipo textual es suficiente, o quieres que se genere siempre una pantalla visual via Stitch MCP en T4?

> [!NOTE]
> **Modo de persistencia**: El proyecto ya usa `openspec` (hay `openspec/config.yaml`). Los nuevos artefactos (`empathy-map.md`, `ideation.md`, `prototype.md`, `usability-test.md`, `iteration-brief.md`) se guardarán en `openspec/changes/{change-name}/`.

---

## Plan de verificación

1. Crear los 6 nuevos skills y verificar que el frontmatter YAML es válido.
2. Validar que `sdd-dt-flow` referencia correctamente cada sub-skill.
3. Ejecutar un ciclo de prueba con un cambio de ejemplo para confirmar que los gates funcionan.
4. Actualizar `.atl/skill-registry.md` con los nuevos skills.
