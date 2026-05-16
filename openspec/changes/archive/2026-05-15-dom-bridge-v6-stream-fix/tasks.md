# Tasks: dom-bridge-v6-stream-fix

## Phase 1: Interactive Client Refactor
- [ ] 1.1 Reescribir `dom-bridge-cli/cli/bridge-ask`:
    - Eliminar la lógica de `curl` a `/ask`.
    - Integrar `gum input`.
    - Ejecutar `gemini` directamente dentro del bash pipeline: `gemini "$PROMPT"`.
    - Añadir manejo de error y espera de tecla final.

## Phase 2: Verification
- [ ] 2.1 Ejecutar `bridge-ask` y verificar que la respuesta aparece en vivo.
- [ ] 2.2 Verificar que el scroll y la persistencia de la ventana son correctos.
