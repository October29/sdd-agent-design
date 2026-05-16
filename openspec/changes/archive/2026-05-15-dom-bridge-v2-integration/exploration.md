# Exploration: dom-bridge-v2-integration

## Current State
La aplicación actual requiere ejecución manual del servidor y comandos explícitos en la terminal para obtener respuestas. El flujo es: Captura (Firefox) -> Servidor (Background) -> Terminal (Manual Command) -> Respuesta (Terminal).

## Affected Areas
- `dom-bridge-cli/server/bridge-server.js`: Debe evolucionar para ser proactivo (ejecutar la IA al recibir datos).
- `dom-bridge-cli/install.sh`: Debe configurar el servicio de usuario de forma robusta.
- **Nuevo Módulo**: `dom-bridge-cli/server/notifier.js` (o integración en server) para disparar notificaciones nativas.

## Approaches
### 1. Proactive Server + Native Notifications (Recomendada)
- **Flujo**: Captura (Firefox) -> Servidor ejecuta `gemini` automáticamente -> Resultado enviado a `notify-send`.
- **Pros**: Zero-terminal, usa herramientas estándar de Linux, respuesta instantánea en burbuja de notificación.
- **Cons**: Las notificaciones estándar tienen límites de texto y formato.
- **Effort**: Medium.

### 2. Electron/GTK Overlay
- **Flujo**: El servidor lanza una ventana flotante personalizada.
- **Pros**: Formato rico (Markdown renderizado).
- **Cons**: Introduce dependencias pesadas (Electron) o complejidad de bindings de UI.
- **Effort**: High.

### 3. Firefox Sidebar/Overlay Integration
- **Flujo**: El servidor responde a la extensión y la extensión inyecta un panel en la web.
- **Pros**: Todo ocurre dentro del navegador.
- **Cons**: Limitado por las políticas de seguridad del sitio (CSP) y sandbox de extensiones.
- **Effort**: Medium/High.

## Recommendation
Se recomienda la **Opción 1** como fase inmediata por su alineación con "Zero dependencias npm" y su ligereza. Usaremos `child_process.exec` para llamar a `gemini` y `notify-send` con el flag `-i` (icon) y `-t 0` (no expira) para que el usuario pueda leer la respuesta con calma.

## Risks
- **Límites de Notificación**: Algunos entornos de escritorio truncan notificaciones muy largas.
- **Concurrency**: Si el usuario captura dos veces seguidas, hay que gestionar la cola de ejecución.

## Ready for Proposal
Yes — Podemos proceder a T3 para diseñar el flujo de automatización y el esquema de notificaciones.
