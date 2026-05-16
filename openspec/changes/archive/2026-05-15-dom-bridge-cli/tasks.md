# Tasks: dom-bridge-cli

## Phase 1: Foundation & Project Setup
- [x] 1.1 Crear estructura de directorios: `dom-bridge-cli/{extension,server,cli}`.
- [x] 1.2 Crear `extension/manifest.json` con permisos `activeTab`, `scripting`, `host_permissions` para localhost y atajo `Alt+Shift+C`.
- [x] 1.3 Crear `extension/icons/` con placeholders básicos.

## Phase 2: Core Server (Node.js)
- [x] 2.1 Implementar `server/bridge-server.js`: servidor HTTP nativo en puerto 7070.
- [x] 2.2 Implementar endpoint `POST /capture`: validación de JSON y guardado en `~/.bridge/context.md`.
- [x] 2.3 Implementar pipeline de Markdown: añadir cabecera con URL/Timestamp al contenido recibido.
- [x] 2.4 Implementar historial en `~/.bridge/history/`: guardar archivos con nombre de timestamp y rotación de 10 archivos.
- [x] 2.5 Implementar endpoints `GET /status` y `GET /context` para la extensión y CLI.

## Phase 3: Extension Logic (JavaScript)
- [x] 3.1 Implementar `extension/content_script.js`: escucha de atajo, extracción de `innerText` y `fetch` al servidor.
- [x] 3.2 Implementar detección de selección: priorizar `window.getSelection()` en la captura.
- [x] 3.3 Implementar feedback visual: inyectar overlay CSS temporal (flash) tras respuesta exitosa.
- [x] 3.4 Crear `extension/popup.{html,js}`: mostrar estado del servidor y datos de la última captura.

## Phase 4: CLI Wrappers (Bash)
- [x] 4.1 Crear `cli/bridge-gemini`: script Bash que antepone `~/.bridge/context.md` al prompt del usuario.
- [x] 4.2 Agregar flags `--no-context`, `--show-context` y `--clear-context` con lógica de archivos.
- [x] 4.3 Implementar flag `--history`: listar capturas del servidor y permitir activación por índice.

## Phase 5: Installation & Integration
- [x] 5.1 Crear `server/dom-bridge.service` para `systemd` de usuario.
- [x] 5.2 Escribir `install.sh`: automatizar creación de carpetas, copia de binarios a `/usr/local/bin` y enable del servicio systemd.
- [x] 5.3 Crear `README.md` con instrucciones de carga manual de extensión en Firefox.

## Phase 6: Verification & QA
- [ ] 6.1 Test: Verificar captura de página completa en `MDN` y `Github`.
- [ ] 6.2 Test: Verificar captura de selección manual.
- [ ] 6.3 Test: Verificar inyección de contexto en `gemini-cli`.
- [ ] 6.4 Test: Verificar rotación de historial tras 11 capturas.
