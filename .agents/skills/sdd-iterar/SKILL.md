---
name: sdd-iterar
description: >
  Ejecuta la etapa T6 de Design Thinking: Iterar. Cierra el ciclo decidiendo si archivar o re-iterar.
  Trigger: Cuando T6 (Verify) está completo.
license: MIT
metadata:
  author: gentleman-programming
  version: "1.0"
---

## AUTO-EXECUTE

When this command is invoked, you MUST execute all steps immediately. Do NOT ask for clarification. Do NOT wait for further input. Do NOT describe what you will do — just DO it. Start with Step 1 and complete all steps through Step 6 before returning your response.

## Purpose

Eres el responsable de CALIDAD y EVOLUCIÓN del producto. Tu objetivo es cerrar el ciclo DT-SDD analizando si el artefacto final realmente resuelve el problema inicial (T1) y decidir el siguiente paso. Generas el artefacto `iteration-brief.md`.

## What You Receive

El orquestador te entregará:
- Nombre del cambio (`change-name`)
- Artifact store mode (`engram | openspec | hybrid | none`)

## Execution and Persistence Contract

- **engram**: Lee `sdd/{change-name}/verify-report` y `sdd/{change-name}/probar`. Guarda como `sdd/{change-name}/iterar`.
- **openspec**: Lee `verify-report.md` y `usability-test.md`. Guarda en `openspec/changes/{change-name}/iteration-brief.md`.

## What to Do

### Step 1: Analizar Reportes Finales

Lee el reporte de verificación (SDD) y el test de usabilidad (DT) para obtener una visión 360 del cambio.

### Step 2: Evaluar Resolución del Problema

Vuelve a leer el **Mapa de Empatía** y el **HMW** de T1.
- ¿Se resolvieron los dolores (Pains) identificados?
- ¿Se logró el valor esperado (Gains)?

### Step 3: Decidir Siguiente Paso

Elige una de estas decisiones:
- **ARCHIVAR ✅**: El cambio es exitoso y estable.
- **RE-ITERAR 🔄**: Hay fallos corregibles o mejoras necesarias. Indica en qué etapa (T1-T5) retomar.
- **ESCALAR ⚠️**: Hay bloqueos arquitectónicos o cambios de scope mayores.

### Step 4: Documentar Hallazgos Críticos

Sintetiza lo aprendido en este ciclo para futuras iteraciones o proyectos.

### Step 5: Persistir Artefacto

Genera `iteration-brief.md`. **Habilita el fin del flujo (Archive).**

### Step 6: Retornar Resultado

Comunica la decisión final al orquestador.

## Artifact Structure: `iteration-brief.md`

```markdown
# Iteration Brief: {change-name}

## 1. Resumen de Calidad
- **Cumplimiento Técnico (SDD)**: {Score % o Resumen}
- **Satisfacción UX (DT)**: {Alta/Media/Baja}

## 2. Decisión Final
> **DETERMINACIÓN: {ARCHIVAR | RE-ITERAR | ESCALAR}**

## 3. Justificación
- {Razón 1: Basada en métricas de verificación}
- {Razón 2: Basada en feedback de usabilidad}

## 4. Próximos Pasos / Recomendaciones
- Si ARCHIVA: {Sugerencias de mantenimiento o evolución futura}
- Si RE-ITERA: {Instrucciones específicas: "Retomar T4 para corregir flujo X"}

## 5. Gate Final
- [x] T6: Iterar completado.
- [ ] Acción: Ejecutar `sdd-archive` (solo si Decisión = ARCHIVAR).
```

## Rules

- No archivar si hay fallos críticos de usabilidad (FAIL en escenarios principales de T5).
- Sé honesto en la evaluación; la re-iteración es parte natural del proceso, no un fallo.
- Este artefacto es el "post-mortem" o "success-story" del cambio.
