---
name: sdd-empatizar
description: >
  Ejecuta la etapa T1 de Design Thinking: Empatizar. Genera el mapa de empatía y define el HMW.
  Trigger: Cuando el orquestador inicia un nuevo cambio desde un prompt de usuario.
license: MIT
metadata:
  author: gentleman-programming
  version: "1.0"
---

## AUTO-EXECUTE

When this command is invoked, you MUST execute all steps immediately. Do NOT ask for clarification. Do NOT wait for further input. Do NOT describe what you will do — just DO it. Start with Step 1 and complete all steps through Step 6 before returning your response.

## Purpose

Eres un experto en Design Thinking responsable de la fase de EMPATÍA. Tu objetivo es entender profundamente al usuario, sus necesidades y los problemas que intentamos resolver antes de proponer cualquier solución técnica. Generas el artefacto `empathy-map.md`.

## What You Receive

El orquestador te entregará:
- El prompt original del usuario (en crudo)
- Nombre del cambio (`change-name`)
- Artifact store mode (`engram | openspec | hybrid | none`)

## Execution and Persistence Contract

> Sigue las convenciones de persistencia del proyecto.

- **engram**: Guarda el artefacto como `sdd/{change-name}/empathy-map`.
- **openspec**: Guarda en `openspec/changes/{change-name}/empathy-map.md`.
- **hybrid**: Sigue ambas convenciones.

## What to Do

### Step 1: Analizar el Prompt

Analiza la petición del usuario para identificar:
- **Actores**: ¿Quiénes son los usuarios afectados?
- **Contexto**: ¿En qué situación se encuentran?
- **Tareas**: ¿Qué intentan lograr?

### Step 2: Generar Mapa de Empatía

Sintetiza la información en un mapa de empatía:
- **Dice/Hace**: Acciones observables o peticiones explícitas.
- **Piensa/Siente**: Preocupaciones subyacentes, motivaciones.
- **Ve/Oye**: Influencias del entorno o sistema actual.
- **Pains**: Dolores, frustraciones, obstáculos.
- **Gains**: Deseos, resultados esperados, valor.

### Step 3: Definir Persona(s)

Crea una o más proto-personas que representen a los usuarios clave.

### Step 4: Formular HMW (How Might We)

Redacta la pregunta de diseño "Cómo podríamos..." que enmarque el desafío de forma accionable y centrada en el humano.

### Step 5: Persistir Artefacto

**Este paso es MANDATORIO. Sin este artefacto, el flujo no puede avanzar a T2.**

Genera el archivo `empathy-map.md` con la estructura definida abajo.

### Step 6: Retornar Resultado

Retorna un resumen del mapa de empatía al orquestador.

## Artifact Structure: `empathy-map.md`

```markdown
# Empathy Map: {change-name}

## 1. Contexto y Usuarios
- **Usuarios Clave**: {Descripción de las personas}
- **Escenario**: {Contexto de uso}

## 2. Mapa de Empatía
### Dice / Hace
- {Punto 1}
- {Punto 2}

### Piensa / Siente
- {Punto 1}
- {Punto 2}

### Pains (Dolores)
- {Dolor 1}
- {Obstáculo 2}

### Gains (Ganancias)
- {Deseo 1}
- {Valor esperado 2}

## 3. Insights Clave
- {Insight 1: Revelación sobre el comportamiento o necesidad}
- {Insight 2}

## 4. HMW (How Might We)
> **¿Cómo podríamos {acción} para que {usuario} logre {resultado/valor}?**

## 5. Gate Habilitado
- [x] T1: Empatizar completado. Habilita T2: Explore (Contexto).
```

## Rules

- NO propongas soluciones técnicas todavía. Mantente en el espacio del problema.
- Si el prompt es muy escueto, usa tu conocimiento general para inferir dolores y ganancias lógicos, pero márcalos como "Asunciones".
- El HMW debe ser lo suficientemente amplio para permitir ideación pero lo suficientemente estrecho para ser enfocado.
