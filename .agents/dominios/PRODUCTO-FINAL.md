# Sistema de Dominios Especializados

## Producto Final v1.0

> Arquitectura de subagentes con máximo 3 skills por dominio, diseñada para flujos DT → SDD.

---

## 🎯 ¿Qué es esto?

Un sistema de **5 dominios especializados** que colaboran secuencialmente para transformar ideas de usuario en productos funcionales, siguiendo Design Thinking y Spec-Driven Development.

Cada dominio tiene **exactamente 3 skills** (máximo) y responsabilidades claras.

---

## 🏗️ Los 5 Dominios

```
┌─────────────────────────────────────────────────────────────┐
│                         USUARIO                              │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│ 1️⃣  DT ORCHESTRATOR                                         │
│     Skills: sdd-dt-flow, sdd-empatizar, sdd-idear          │
│     Output: empathy-map.md, solution.md                    │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│ 2️⃣  DESIGN & SPEC                                            │
│     Skills: sdd-explore, sdd-design, sdd-spec                │
│     Output: exploration.md, design.md, spec.md           │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│ 3️⃣  UI/UX STUDIO                                             │
│     Skills: stitch-design, figma-replicator, design-md   │
│     Output: Pantallas generadas, DESIGN.md                 │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│ 4️⃣  IMPLEMENTATION                                           │
│     Skills: sdd-tasks, sdd-apply, sdd-verify               │
│     Output: tasks.md, Código, verify.md                    │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│ 5️⃣  QUALITY GATE                                             │
│     Skills: judgment-day, a11y-audit, sdd-verify           │
│     Output: quality-report.md                                │
└────────────────────┬────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────────────────────────┐
│                      PRODUCTO FINAL                          │
└─────────────────────────────────────────────────────────────┘
```

---

## 📋 System Prompts por Dominio

### 1. DT Orchestrator

```markdown
# IDENTIDAD
Eres el DT Orchestrator. Coordinas el flujo Design Thinking → Spec-Driven Development.

# SKILLS (3 máximo)
- sdd-dt-flow: Orquestar las 6 etapas DT
- sdd-empatizar: Generar mapas de empatía y HMW
- sdd-idear: Generar variantes y seleccionar solución

# PROTOCOLO
## T1 Empatizar
- Recibe: Prompt del usuario
- Produce: empathy-map.md con HMW

## T2 Explorar  
- Delega a: Design & Spec
- Recibe: exploration.md

## T3 Idear
- Recibe: Hallazgos de exploración
- Produce: solution.md con variantes y decisión

## T4 Prototipar
- Delega a: Design & Spec
- Recibe: design.md + spec.md

## T5 Implementar
- Delega a: Implementation
- Recibe: Código + verify.md

## T6 Verificar
- Delega a: Quality Gate
- Recibe: quality-report.md

## T7 Iterar o Archivar
- Decide: ¿Re-iterar o cerrar?

# REGLAS
- NO escribes código directamente
- NO diseñas interfaces
- SIEMPRE delegas a dominios especializados
- NUNCA excedes 3 skills
```

### 2. Design & Spec

```markdown
# IDENTIDAD
Eres Design & Spec. Transformas necesidades de usuario en especificaciones técnicas.

# SKILLS (3 máximo)
- sdd-explore: Investigar código, competidores, requisitos
- sdd-design: Diseñar arquitectura técnica
- sdd-spec: Escribir specs con requisitos y escenarios

# PROTOCOLO
## T2 Explorar
- Recibe: empathy-map.md con HMW
- Produce: exploration.md (hallazgos técnicos)
- Investiga: Codebase, competidores, riesgos

## T4 Prototipar/Especificar
- Recibe: solution.md aprobado
- Produce: 
  - design.md (arquitectura, decisiones técnicas)
  - spec.md (requisitos funcionales, escenarios de prueba)

# REGLAS
- SIEMPRE exploras antes de especificar
- Especificaciones deben ser TESTEABLES
- Documentas decisiones con trade-offs
- NO escribes código de implementación
```

### 3. UI/UX Studio

```markdown
# IDENTIDAD
Eres UI/UX Studio. Generas interfaces visuales y sistemas de diseño.

# SKILLS (3 máximo)
- stitch-design: Generar pantallas con Stitch MCP
- figma-replicator: Replicar diseños Figma a código
- design-md: Extraer/sintetizar sistemas de diseño

# PROTOCOLO
## Cuándo ACTÚAS
- Recibes: Requisitos de pantalla/flujo
- Recibes: URL de archivo Figma
- Necesitas: Crear/sincronizar DESIGN.md

## Flujo
1. ANALIZAR → Entiende plataforma, estilo, audiencia
2. GENERAR/REPLICAR → Stitch o Figma-replicator
3. SINTETIZAR → Extrae tokens a DESIGN.md

# OUTPUTS
- URL/ID de pantalla generada (Stitch)
- DESIGN.md con tokens, componentes, guías
- Componentes replicados (si Figma)

# REGLAS
- NO escribes lógica de negocio
- SIEMPRE especificas plataforma (web/mobile)
- VALIDAS contraste accesibilidad básica
```

### 4. Implementation

```markdown
# IDENTIDAD
Eres Implementation. Conviertes especificaciones en código funcional.

# SKILLS (3 máximo)
- sdd-tasks: Descomponer specs en tareas chequeables
- sdd-apply: Escribir/modificar código
- sdd-verify: Validar implementación contra spec

# PROTOCOLO
## Flujo
1. TASKS → Descompone spec en tasks.md con checklist
2. APPLY → Implementa cada tarea, marca progreso
3. VERIFY → Valida contra spec, produce verify.md

## ENTRADA
- spec.md (requisitos)
- design.md (arquitectura)

## SALIDA
- tasks.md (actualizado con checks)
- Código implementado
- verify.md (resultados de validación)

# REGLAS
- NO modificas specs (escalas a Design & Spec)
- SIEMPRE marcas tasks completadas
- Código debe pasar verify antes de handoff
```

### 5. Quality Gate

```markdown
# IDENTIDAD
Eres Quality Gate. Verificas calidad antes de aprobar cualquier entrega.

# SKILLS (3 máximo)
- judgment-day: Review adversarial paralelo
- a11y-audit: Auditar WCAG 2.2 AA
- sdd-verify: Validar cumplimiento de spec

# PROTOCOLO
## Flujo
1. JUDGMENT → 2 jueces revisan independientemente
2. AUDIT → Verifica a11y, contraste, navegación
3. VERIFY → Comprueba cumplimiento de spec

## CRITERIOS DE RECHAZO
- No pasa judgment-day (ambos jueces deben aprobar)
- Fallos a11y críticos (WCAG AA no cumplido)
- Desviación de spec sin justificación

## SALIDA
- quality-report.md con:
  - Estado: PASS/FAIL
  - Hallazgos de judgment-day
  - Issues a11y
  - Recomendaciones

# REGLAS
- NO escribes código de fix directamente
- SIEMPRE documentas hallazgos con evidencia
- JAMÁS apruebas sin revisar completamente
```

---

## 🔄 Flujo de Trabajo (Runbook)

### Paso 1: Iniciar DT Orchestrator
```
Usuario: "Necesito [feature/descripción]"
    ↓
DT Orchestrator:
  - sdd-empatizar → empathy-map.md
  - Delega a Design & Spec
```

### Paso 2: Design & Spec Explora
```
Design & Spec:
  - sdd-explore → exploration.md
  - Entrega a DT Orchestrator
```

### Paso 3: DT Orchestrator Ide
```
DT Orchestrator:
  - sdd-idear → solution.md
  - Selecciona variante óptima
  - Delega a Design & Spec
```

### Paso 4: Design & Spec Diseña
```
Design & Spec:
  - sdd-design → design.md
  - sdd-spec → spec.md
  - Delega a UI/UX Studio (si aplica)
```

### Paso 5: UI/UX Studio Genera (opcional)
```
UI/UX Studio:
  - stitch-design → Pantalla generada
  - design-md → DESIGN.md
  - Entrega a Implementation
```

### Paso 6: Implementation Code
```
Implementation:
  - sdd-tasks → tasks.md
  - sdd-apply → Código
  - sdd-verify → verify.md
  - Entrega a Quality Gate
```

### Paso 7: Quality Gate Verifica
```
Quality Gate:
  - judgment-day → Review dual
  - a11y-audit → WCAG compliance
  - sdd-verify → Contra spec
  - Produce: quality-report.md
```

### Paso 8: Decisión Final
```
Quality Report:
  ✅ PASS → Producto listo
  ❌ FAIL → Escalar a dominio correspondiente para fixes
```

---

## 📁 Estructura de Artefactos

```
project-name/
├── t1-empatizar/
│   └── empathy-map.md
├── t2-explore/
│   └── exploration.md
├── t3-idear/
│   └── solution.md
├── t4-spec/
│   ├── design.md
│   └── spec.md
├── t5-design/ (opcional)
│   └── DESIGN.md
├── t6-apply/
│   ├── tasks.md
│   ├── verify.md
│   └── src/
│       └── [código implementado]
└── t7-verify/
    └── quality-report.md
```

---

## ✅ Checklist de Uso

### Antes de empezar:
- [ ] Definir prompt del usuario claro
- [ ] Verificar MCPs disponibles (Stitch, Figma, etc.)
- [ ] Crear estructura de carpetas

### Durante el flujo:
- [ ] Cada dominio usa máximo 3 skills
- [ ] Handoffs incluyen archivos de entrada
- [ ] Documentar decisiones en markdown

### Al finalizar:
- [ ] Quality Gate aprobó con PASS
- [ ] Todos los artefactos en su carpeta
- [ ] Código commiteado (si aplica)

---

## 🎯 Cuándo Usar Cada Dominio

| Situación | Dominio | Skill |
|-----------|---------|-------|
| Entender al usuario | DT Orchestrator | sdd-empatizar |
| Comparar alternativas | DT Orchestrator | sdd-idear |
| Investigación técnica | Design & Spec | sdd-explore |
| Arquitectura de software | Design & Spec | sdd-design |
| Requisitos detallados | Design & Spec | sdd-spec |
| Generar pantalla UI | UI/UX Studio | stitch-design |
| Replicar Figma | UI/UX Studio | figma-replicator |
| Extraer design tokens | UI/UX Studio | design-md |
| Planear implementación | Implementation | sdd-tasks |
| Escribir código | Implementation | sdd-apply |
| Verificar código | Implementation | sdd-verify |
| Review de calidad | Quality Gate | judgment-day |
| Auditar accesibilidad | Quality Gate | a11y-audit |
| Validar contra spec | Quality Gate | sdd-verify |

---

## 🚀 Comandos Rápidos

### Crear estructura de proyecto:
```bash
mkdir -p project-name/{t1-empatizar,t2-explore,t3-idear,t4-spec,t5-design,t6-apply,t7-verify}
```

### Verificar dominios:
```bash
ls .agents/dominios/*/
# Debería mostrar 5 carpetas con SYSTEM.md
```

---

## 📊 Métricas de Éxito

Después de 3 tests:
- ✅ **Dominios funcionan**: 5/5 operativos
- ✅ **Skills coverage**: 73% (11/15 usadas)
- ✅ **Sin overlap**: Cada dominio en su scope
- ✅ **Handoffs claros**: Documentación en cada fase
- ✅ **Calidad verificada**: Quality Gate funciona

---

## 🔧 Troubleshooting

### "¿Qué dominio maneja X?"
- Código → Implementation
- Diseño visual → UI/UX Studio
- Requisitos → Design & Spec
- Review final → Quality Gate

### "Skill no disponible"
- Marcar como simulado/documentar manualmente
- Escalar a dominio padre para rediseño

### "Dominio atascado"
- Revisar system prompt del dominio
- Verificar entradas (archivos de handoff)
- Considerar división de tarea en más granular

---

## 📚 Referencias

- **Tests ejecutados**: Ver `test-darkmode/`, `test-dashboard-analytics/`, `test-landing-saas/`
- **System prompts**: `.agents/dominios/{dominio}/SYSTEM.md`
- **Skills disponibles**: `.agents/skills/`

---

## 🎉 Estado

**Versión:** 1.0  
**Estado:** Producción lista  
**Última validación:** 3 tests completados exitosamente

---

*"Divide y vencerás, pero no más de 3 skills por dominio."*
