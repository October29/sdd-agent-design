# Exploration: dom-bridge-v5-power-user

## Current State
DOM Bridge está limitado a capturas desde Firefox. El usuario debe abrir la terminal para realizar consultas personalizadas o usar otras fuentes de texto.

## Affected Areas
- `dom-bridge-cli/cli/bridge-ask` (Nuevo): Interfaz de entrada para consultas.
- `dom-bridge-cli/cli/bridge-clip` (Nuevo): Capturador de portapapeles.
- `dom-bridge-cli/server/bridge-server.js`: Soportar nuevas fuentes de entrada.
- `dom-bridge-cli/install.sh`: Registrar los nuevos scripts.

## Approaches
### 1. Unified Server Endpoint (Recomendada)
- **Flujo**: Los scripts `bridge-ask` y `bridge-clip` son clientes ligeros que envían datos al servidor central.
- **Pros**: Mantiene el historial en un solo lugar (`~/.bridge/history`), centraliza la lógica de IA y garantiza que todas las respuestas usen el mismo pop-up de visualización.
- **UI de Entrada**: Usaremos `gum input` dentro de una terminal Alacritty de clase `dom-bridge-pop` para una estética coherente.
- **Effort**: Medium.

### 2. Standalone Client Scripts
- **Idea**: Que los scripts llamen a `gemini` directamente sin pasar por el servidor.
- **Cons**: Se pierde el registro en el historial unificado y se duplica la lógica de lanzamiento del pop-up.

## Recommendation
Se recomienda la **Opción 1**. El servidor Node.js se mantendrá como el orquestador principal. Añadiremos un endpoint `/ask` que reciba `{ prompt, context }`. `bridge-ask` capturará el clipboard automáticamente para usarlo como contexto si el usuario no especifica lo contrario.

## UI/UX Plan
- **bridge-ask**: Terminal pequeña -> `gum input --placeholder "Escribe tu duda..."` -> POST server -> Pop-up respuesta.
- **bridge-clip**: Atajo de teclado (configurado por el usuario) -> lee `wl-paste` -> POST server -> Pop-up respuesta (resumen).

## Ready for Proposal
Yes — Procedemos a T3 para formalizar los nuevos contratos y scripts.
