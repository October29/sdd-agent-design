# Tasks: dom-bridge-v2-integration

## Phase 1: Proactive Server Implementation
- [x] 1.1 Importar `child_process` en `server/bridge-server.js`.
- [x] 1.2 Implementar función `notify(title, message)` usando `notify-send`.
- [x] 1.3 Implementar función `runAI(content)` que ejecute `gemini` con un prompt de resumen/análisis.
- [x] 1.4 Integrar `runAI` en el flujo de `POST /capture` después de guardar el archivo.

## Phase 2: Service & UX Polish
- [x] 2.1 Modificar `install.sh` para asegurar `systemctl --user enable` y mostrar instrucciones claras de carga.
- [x] 2.2 Agregar notificación de "Captura recibida... procesando con IA" para feedback inmediato.
- [x] 2.3 Manejar errores de la IA (timeout, fallos) enviando una notificación de error.

## Phase 3: Verification
- [x] 3.1 Test: Enviar captura vía `curl` y verificar llegada de 2 notificaciones (proceso y resultado).
- [x] 3.2 Test: Verificar que el servicio systemd persiste tras reiniciar (simulado con stop/start).
