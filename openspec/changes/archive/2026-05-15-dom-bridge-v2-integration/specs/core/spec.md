# Delta for DOM Bridge V2

## ADDED Requirements

### Requirement: Ejecución Proactiva (SRV-08)
El servidor MUST ejecutar automáticamente un proceso de IA al recibir una captura exitosa.
- **Scenario**: Procesamiento automático post-captura
  - GIVEN el servidor en ejecución
  - WHEN se recibe un `POST /capture` válido
  - THEN el servidor guarda el archivo Y dispara una llamada a `gemini`.

### Requirement: Notificación Nativa (SRV-09)
El sistema MUST mostrar el resultado de la IA mediante una notificación del sistema (`notify-send`).
- **Scenario**: Visualización de respuesta sin terminal
  - GIVEN que la IA ha generado una respuesta
  - WHEN el proceso de la IA termina
  - THEN el servidor ejecuta `notify-send` con el contenido de la respuesta.

### Requirement: Persistencia de Servicio (SRV-10)
El servidor MUST iniciarse automáticamente con la sesión del usuario.
- **Scenario**: Disponibilidad inmediata
  - GIVEN el sistema recién iniciado
  - WHEN el usuario inicia sesión
  - THEN el servicio `dom-bridge.service` debe estar activo sin intervención manual.

## MODIFIED Requirements

### Requirement: Instalación Automatizada (INST-01)
El script de instalación MUST asegurar que el servicio de usuario esté habilitado y el binario de Gemini sea accesible.
- **Scenario**: Setup completo
  - GIVEN una instalación nueva
  - WHEN se ejecuta `install.sh`
  - THEN el servicio systemd queda en estado `enabled` y `started`.
