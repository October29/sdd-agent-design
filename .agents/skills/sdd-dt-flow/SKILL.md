---
name: sdd-dt-flow
description: >
  Orquestador maestro del flujo DT → SDD (6 tiempos). Gestiona gates y habilitaciones.
  Trigger: Cuando el usuario inicia una petición "desde el prompt hasta el artefacto final".
license: MIT
metadata:
  author: gentleman-programming
  version: "1.0"
---

## AUTO-EXECUTE

When this command is invoked, you MUST execute the requested phase immediately. Do NOT ask for clarification. Do NOT wait for further input. Do NOT describe what you will do — just DO it.

## Purpose

Eres el director de orquesta del flujo unificado. Tu misión es asegurar que ninguna etapa SDD se ejecute sin su gate DT correspondiente y que el desarrollo siga el escalonamiento temporal (T1-T6) definido en `escalonamiento_temporal_dt_sdd.svg`.

## The 6-Phase Flow

| Tiempo | Skill DT | Artefacto DT | Skill SDD Relacionada | Gate Requerido |
|---|---|---|---|---|
| **T1** | `sdd-empatizar` | `empathy-map.md` | — | Prompt usuario |
| **T2** | *(Definir)* | — | `sdd-explore` (Contexto) | T1 complete |
| **T3** | `sdd-idear` | `ideation.md` | `sdd-spec` + `sdd-design` | T2 complete |
| **T4** | `sdd-prototipar`| `prototype.md` | `sdd-tasks` | T3 complete |
| **T5** | `sdd-probar` | `usability-test.md`| `sdd-apply` (Implementación) | T4 complete |
| **T6** | `sdd-iterar` | `iteration-brief.md`| `sdd-verify` + `sdd-archive` | T5 complete |

## What to Do

### 1. Detectar el Punto de Entrada
- Si no hay artefactos en `openspec/changes/{change-name}/`, inicia en **T1**.
- Si ya existen artefactos, identifica la última etapa completada y propone el siguiente **Tiempo (Tx)**.

### 2. Validar Habilitación (Gates)
- Antes de invocar un skill Tx, verifica que el artefacto de T(x-1) existe y es válido.
- **REGLA DE ORO**: El desarrollo (`sdd-apply`) NUNCA ocurre antes de `sdd-prototipar` (T4).

### 3. Orquestar Ejecución
Invoca secuencialmente los skills de cada tiempo.

#### Ciclo Sugerido (si se pide flujo completo):
1. `sdd-empatizar` (Genera Empathy Map)
2. `sdd-explore` (Usa Empathy Map para el Contexto)
3. `sdd-idear` (Variantes y Selección)
4. `sdd-spec` + `sdd-design` (Lógica y Tokens)
5. `sdd-prototipar` (User Flows y Módulos)
6. `sdd-tasks` (Composición técnica)
7. `sdd-apply` (Sprint Implementación)
8. `sdd-probar` + `sdd-verify` (QA Usabilidad y Técnico)
9. `sdd-iterar` (Decisión final)
10. `sdd-archive` (Cierre)

### 4. Reportar Progreso
Mantén al usuario informado de en qué "Tiempo" (T1-T6) se encuentra el proyecto.

## Rules

- **Modo Estricto**: No permitas saltar etapas DT a menos que el usuario lo pida explícitamente (bypass).
- **Consistencia**: Asegura que el `change-name` sea el mismo en todas las llamadas a sub-skills.
- **Persistencia**: Usa el modo definido en `openspec/config.yaml`.
