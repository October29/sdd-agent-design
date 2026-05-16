# Tasks: dom-bridge-v3-floating-ui

## Phase 1: Server Logic Update
- [x] 1.1 Modificar `server/bridge-server.js`:
    - Cambiar `sendNotification` (final) por escritura a `/tmp/dom-bridge-last.txt`.
    - Implementar `launchPopUp()` que ejecute `alacritty --class dom-bridge-pop -e bash -c "..."`.
    - Mantener la notificación inicial "Procesando..." para feedback inmediato.

## Phase 2: WM Integration (Hyprland)
- [x] 2.1 Modificar `~/.config/hypr/hyprland.lua`:
    - Añadir regla: `o.window("dom-bridge-pop", { float = true, center = true, size = { 800, 500 } })`.
- [x] 2.2 Validar configuración con `hyprctl reload`.

## Phase 3: Installer & Integration
- [x] 3.1 Actualizar `install.sh` para incluir un paso de "Configurando reglas de ventana".
- [x] 3.2 Asegurar que el servidor tenga permisos para lanzar procesos de UI.

## Phase 4: Verification
- [x] 4.1 Simular captura y verificar apertura de terminal flotante.
- [x] 4.2 Verificar que el contenido sea legible y el scroll funcione.
