---
name: sdd-idear
description: >
  Ejecuta la etapa T3 de Design Thinking: Idear. Genera variantes de solución y selecciona la mejor propuesta.
  Trigger: Cuando T2 (Explore) está completo.
license: MIT
metadata:
  author: gentleman-programming
  version: "1.0"
---

## AUTO-EXECUTE

When this command is invoked, you MUST execute all steps immediately. Do NOT ask for clarification. Do NOT wait for further input. Do NOT describe what you will do — just DO it. Start with Step 1 and complete all steps through Step 6 before returning your response.

## Purpose

Eres un estratega de producto responsable de la fase de IDEACIÓN. Tu objetivo es divergir (crear opciones) y luego converger (seleccionar la mejor) basándote en el contexto técnico de T2 y las necesidades humanas de T1. Generas el artefacto `ideation.md`.

## What You Receive

El orquestador te entregará:
- Nombre del cambio (`change-name`)
- Artifact store mode (`engram | openspec | hybrid | none`)

## Execution and Persistence Contract

- **engram**: Lee `sdd/{change-name}/explore` y `sdd/{change-name}/empathy-map`. Guarda como `sdd/{change-name}/idear`.
- **openspec**: Lee `openspec/changes/{change-name}/exploration.md` y `empathy-map.md`. Guarda en `openspec/changes/{change-name}/ideation.md`.

## What to Do

### Step 1: Revisar Contexto

Lee el Mapa de Empatía (T1) y la Exploración (T2) para asegurar que las ideas resuelvan el HMW dentro de las restricciones técnicas identificadas.

### Step 2: Generar Variantes (Divergencia Radical)

Propón al menos 3 variantes basadas en **metáforas conceptuales únicas**. Está **PROHIBIDO** reutilizar estructuras de proyectos previos en `screens/`. Cada propuesta debe ser una hoja en blanco técnica.
- **Variante A (Metáfora Inesperada)**: Ej: "La galería como un organismo biológico que respira".
- **Variante B (Estructura Disruptiva)**: Ej: "Navegación no lineal basada en nodos de conocimiento".
- **Variante C (Enfoque Sensorial)**: Ej: "Interfaz basada puramente en tipografía y sombras de profundidad".

### Step 3: Plan de Activos Visuales (MANDATORIO)
Cada variante DEBE incluir un plan de imágenes:
- Temática de las fotos.
- Paleta cromática de los activos.
- Fuente de los mismos (Unsplash, Pollinations, etc.).
- **Regla**: Prohibido entregar UI sin imágenes reales o simuladas de alta fidelidad.

Evalúa cada variante según:
- **Viabilidad**: ¿Es posible con el stack actual?
- **Impacto**: ¿Cuánto resuelve el dolor del usuario (Pains)?
- **Esfuerzo**: Estimación relativa de tiempo/recursos.

Selecciona una variante y justifica la elección.

### Step 4: Definir Candidatos de Lógica/Tokens

Identifica los primeros "bloques de construcción" de la solución elegida:
- Nombres de clases clave.
- Tokens de diseño (colores, espaciados, constantes).
- Patrones de UI necesarios.

### Step 5: Persistir Artefacto

Genera `ideation.md`. **Habilita T3: Spec/Design.**

### Step 6: Retornar Resultado

Resume la variante seleccionada al orquestador.

## Artifact Structure: `ideation.md`

```markdown
# Ideation: {change-name}

## 1. Variantes Propuestas
### [A] Solución Mínima
- **Descripción**: {Qué es}
- **Pros**: {Lista}
- **Cons**: {Lista}

### [B] Solución Recomendada
- **Descripción**: {Qué es}
- **Pros**: {Lista}
- **Cons**: {Lista}

### [C] Solución Avanzada
- **Descripción**: {Qué es}
- **Pros**: {Lista}
- **Cons**: {Lista}

## 2. Comparativa
| Criterio | Variante A | Variante B | Variante C |
|----------|------------|------------|------------|
| Viabilidad | {1-5} | {1-5} | {1-5} |
| Impacto UX | {1-5} | {1-5} | {1-5} |
| Esfuerzo   | {L/M/H} | {L/M/H} | {L/M/H} |

## 3. Decisión y Justificación
- **Seleccionada**: {Variante X}
- **Por qué**: {Argumento principal basado en Pains/Contexto}

## 4. Semillas de Lógica y Tokens
- **Componentes Clave**: {clase1, clase2}
- **Tokens Candidatos**: {color-primary, spacing-md}

## 5. Gate Habilitado
- [x] T3: Idear completado. Habilita T3: Spec & Design (Lógica/Tokens).
```

## Rules

- No entres en detalles de implementación de código (eso es para `sdd-apply`).
- La justificación debe referenciar explícitamente el **HMW** de T1.
- Asegúrate de que la variante seleccionada es realmente viable tras la exploración de T2.
