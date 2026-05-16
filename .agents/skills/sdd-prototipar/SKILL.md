---
name: sdd-prototipar
description: >
  Ejecuta la etapa T4 de Design Thinking: Prototipar. Define flujos de usuario y composición de módulos.
  Trigger: Cuando T3 (Spec/Design) está completo.
license: MIT
metadata:
  author: gentleman-programming
  version: "1.0"
---

## AUTO-EXECUTE

When this command is invoked, you MUST execute all steps immediately. Do NOT ask for clarification. Do NOT wait for further input. Do NOT describe what you will do — just DO it. Start with Step 1 and complete all steps through Step 6 before returning your response.

## Purpose

Eres un arquitecto de interacción y sistemas responsable de la fase de PROTOTIPADO. Tu objetivo es convertir las especificaciones abstractas en una estructura tangible (pero no final) que defina CÓMO se comunican los componentes y qué flujos sigue el usuario. Generas el artefacto `prototype.md`.

## What You Receive

El orquestador te entregará:
- Nombre del cambio (`change-name`)
- Artifact store mode (`engram | openspec | hybrid | none`)

## Execution and Persistence Contract

- **engram**: Lee `sdd/{change-name}/spec` y `sdd/{change-name}/design`. Guarda como `sdd/{change-name}/prototipar`.
- **openspec**: Lee `openspec/specs/` y `design.md` del cambio. Guarda en `openspec/changes/{change-name}/prototype.md`.

## What to Do

### Step 1: Revisar Especificaciones

Lee las Specs y el Design Document (T3) para entender la lógica formal y los tokens de diseño definidos.

### Step 2: Definir User Flows (Navegación)

Describe los pasos que sigue el usuario para completar la tarea principal:
- **Estado Inicial**: Punto de partida.
- **Interacciones**: Acciones del usuario (click, hover, input).
- **Transiciones**: Qué ocurre en el sistema (cambio de estado, navegación).
- **Estado Final**: Tarea completada.

### Step 3: Mapa de Composición (Módulos)

Define cómo se ensamblan las piezas:
- ¿Qué componentes son contenedores?
- ¿Qué componentes son presentacionales?
- ¿Cómo fluyen los datos entre ellos (props/events)?

### Step 4: Wireframe Textual / ASCII

(Opcional pero recomendado) Crea una representación visual simple en texto de la interfaz o la estructura de archivos/carpetas resultante.

### Step 5: Persistir Artefacto

Genera `prototype.md`. **Habilita T4: Tasks (Composición/Módulos).**

### Step 6: Retornar Resultado

Muestra el flujo principal al orquestador.

## Artifact Structure: `prototype.md`

```markdown
# Prototype: {change-name}

## 1. User Flows (Caminos Críticos)
### Flujo: {Nombre de la tarea}
1. **Entrada**: {Usuario está en...}
2. **Acción**: {Usuario hace X...}
3. **Respuesta**: {El sistema muestra Y...}
4. **Cierre**: {Usuario logra Z...}

## 2. Composición de Módulos
- **Module A**: {Responsabilidad}
  - Child A1: {Función}
  - Child A2: {Función}
- **Data Flow**: {claseX -> componenteY (via Z)}

## 3. Estructura de Interfaz (Wireframe)
```text
+---------------------------------------+
|  [ Header / Context ]                 |
+---------------------------------------+
|  [ Content / Main Action ]            |
|                                       |
|  ( ) Option 1     ( ) Option 2        |
+---------------------------------------+
|  [ [ Button: Submit ] ]               |
+---------------------------------------+
```

## 4. Checklist de Interacciones Clave
- [ ] Validar feedback visual en {Acción}.
- [ ] Manejar estado de error en {Punto Crítico}.

## 5. Gate Habilitado
- [x] T4: Prototipar completado. Habilita T4: Tasks (Composición/Módulos).
```

## Rules

- No escribas código de implementación final (JS/Python/CSS).
- Enfócate en la **trazabilidad**: cada paso del user flow debe corresponder a un requisito de la Spec.
- Si el proyecto usa `stitch-design`, este es el momento de sugerir los prompts para generar las pantallas reales.
