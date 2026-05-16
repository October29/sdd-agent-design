# Tasks: dom-bridge-v5-power-user

## Phase 1: Server Enhancement
- [x] 1.1 Modificar `server/bridge-server.js`:
    - Implementar endpoint `POST /ask`.
    - Modularizar `runAIProcess(prompt, context, url)` para aceptar prompts dinámicos.
    - Asegurar que las peticiones de `/ask` también se guarden en el historial.

## Phase 2: CLI Power Tools
- [x] 2.1 Crear `dom-bridge-cli/cli/bridge-clip`:
    - Leer clipboard con `wl-paste`.
    - Enviar a `POST /capture` (simulado).
- [x] 2.2 Crear `dom-bridge-cli/cli/bridge-ask`:
    - Lanzar terminal flotante con `gum input`.
    - Leer clipboard como contexto.
    - Enviar a `POST /ask`.
- [x] 2.3 Dar permisos de ejecución a los nuevos scripts.

## Phase 3: Installer Update
- [x] 3.1 Actualizar `install.sh` para copiar `bridge-clip` y `bridge-ask` a `/usr/local/bin`.

## Phase 4: Verification
- [x] 4.1 Test: Copiar texto de este chat y ejecutar `bridge-clip`.
- [x] 4.2 Test: Ejecutar `bridge-ask`, preguntar "¿Qué acabamos de hacer?" y verificar respuesta.
