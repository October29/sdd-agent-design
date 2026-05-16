# Tasks: dom-bridge-v4-ui-debug

## Phase 1: New UI Component
- [x] 1.1 Crear `dom-bridge-cli/cli/bridge-popup` con lógica de lanzamiento de Alacritty y espera de tecla.
- [x] 1.2 Dar permisos de ejecución a `bridge-popup`.

## Phase 2: Server Refactor
- [x] 2.1 Modificar `server/bridge-server.js`:
    - Cambiar `exec` por `spawn` en `runAIProcess`.
    - Implementar redirección de stdin/archivo para `gemini`.
    - Cambiar `launchPopUp` para que invoque a `bridge-popup`.
- [x] 2.2 Eliminar escapes de strings inseguros en el servidor.

## Phase 3: Installer & Integration
- [x] 3.1 Modificar `install.sh` para copiar `bridge-popup` a `/usr/local/bin`.
- [x] 3.2 Asegurar que el servicio systemd herede el entorno gráfico completo (añadir a `install.sh` comando `systemctl --user import-environment`).

## Phase 4: Verification
- [x] 4.1 Prueba manual de `bridge-popup`.
- [x] 4.2 Prueba de integración con captura real.
