# Ideation: dom-bridge-cli

## 1. Variantes Propuestas
### [A] Solución Mínima: "The Invisible Pipe"
- **Descripción**: Un puente puro y directo. Sin popup, sin feedback visual complejo. Solo el atajo de teclado envía a un archivo fijo.
- **Pros**: Cero distracciones, implementación ultra rápida, mínima huella de memoria.
- **Cons**: El usuario no sabe si funcionó hasta que falla el comando en la terminal. No permite seleccionar qué enviar.

### [B] Solución Recomendada: "The Tactile Bridge"
- **Descripción**: Enfocada en el feedback y el control. Incluye flash visual en la pestaña (verde/rojo), popup con estado del servidor y detección inteligente de selección (si hay texto marcado, envía eso; si no, toda la página).
- **Pros**: Resuelve el "Pain" de la incertidumbre. Da control granular al usuario. Mantiene la arquitectura ligera.
- **Cons**: Requiere un poco más de trabajo en la extensión (UI del popup).

### [C] Solución Avanzada: "The Knowledge Stream"
- **Descripción**: Historial persistente con slots de memoria. El servidor no solo guarda el último contexto, sino que permite etiquetar capturas y el CLI permite elegir entre ellas (ej. `bridge-gemini --slot docs`).
- **Pros**: Ideal para investigadores que trabajan con múltiples fuentes simultáneamente.
- **Cons**: Mayor complejidad en el CLI wrapper y en la gestión de archivos del servidor. Riesgo de sobre-ingeniería para un MVP.

## 2. Comparativa
| Criterio | Variante A | Variante B | Variante C |
|----------|------------|------------|------------|
| Viabilidad | 5 | 5 | 4 |
| Impacto UX | 3 | 5 | 4 |
| Esfuerzo   | L | M | H |

## 3. Decisión y Justificación
- **Seleccionada**: **Variante B (The Tactile Bridge)**.
- **Por qué**: Resuelve directamente el HMW ("inyectar contexto de forma instantánea y estructurada") proporcionando el feedback necesario para que el usuario confíe en la herramienta. La detección automática de selección es clave para la "fluidez" identificada en los Gains de T1, evitando que el usuario tenga que configurar nada antes de capturar.

## 4. Semillas de Lógica y Tokens
- **Componentes Clave**: `CaptureService` (Extensión), `ContextManager` (Server), `CLIInjector` (Bash).
- **Tokens Candidatos**: 
  - `COLOR_SUCCESS: #4ade80` (Verde para flash y estado online)
  - `COLOR_ERROR: #f87171` (Rojo para errores)
  - `PORT: 7070` (Default bridge port)
  - `CONTEXT_FILE: ~/.bridge/context.md`
  - `HISTORY_DIR: ~/.bridge/history/`

## 5. Plan de Activos Visuales
- **Extensión**: Iconos minimalistas en escala de grises para modo reposo, con un pequeño punto verde de estado.
- **Feedback**: Overlay CSS sutil (flash) de 300ms al capturar.
- **Terminal**: Uso de secuencias ANSI para colores en el output del servidor (Node nativo soporta esto sin librerías).

## 6. Gate Habilitado
- [x] T3: Idear completado. Habilita T3: Spec & Design (Lógica/Tokens).
