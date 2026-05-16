# Exploration: dom-bridge-v4-ui-debug

## Current State
La V3 implementa el lanzamiento de Alacritty mediante `exec` en Node.js. Los logs muestran que el servidor recibe la captura y que la IA responde. Sin embargo, el usuario no ve la terminal y reporta que ve "notificaciones incompletas".

## Affected Areas
- `dom-bridge-cli/server/bridge-server.js`: Lógica de lanzamiento de UI.
- `dom-bridge-cli/install.sh`: Configuración del servicio.
- `dom-bridge-cli/server/pop-up.sh` (Nueva propuesta): Script robusto para la UI.

## Hypotheses
1. **Fallo de Lanzamiento GUI**: El servicio systemd puede estar perdiendo el contexto de Wayland/X11 a pesar de las variables de entorno.
2. **Argumentos Demasiado Largos**: `exec` con un prompt gigante inyectado como string puede fallar silenciosamente o corromperse.
3. **Mala Interpretación del Usuario**: El usuario podría estar viendo errores de `notify-send` que el servidor dispara cuando algo falla, y confunde esto con la respuesta truncada.
4. **Reglas de Hyprland**: Si Alacritty se abre pero Hyprland lo manda a otro workspace o lo oculta, el usuario no lo ve.

## Approaches
### 1. Script Pop-up Independiente + Spawn
- **Cambio**: Crear `server/popup.sh` que reciba el archivo y gestione la ventana. Usar `spawn` en Node para lanzarlo sin los límites de buffer de `exec`.
- **Pros**: Aísla la lógica de UI de la lógica de red. Permite probar el pop-up de forma independiente.
- **Effort**: Low.

### 2. Mejora del Entorno Systemd
- **Cambio**: Asegurar que el servicio use `Environment=WAYLAND_DISPLAY=wayland-1 DISPLAY=:0` explícitamente o use `uwsm` si está disponible.
- **Pros**: Estabiliza el lanzamiento de apps gráficas.

### 3. Uso de `glow` para Renderizado
- **Cambio**: Si el usuario prefiere "terminal flotante", usemos un renderizador de Markdown real en lugar de `cat`.

## Recommendation
Se recomienda la **Opción 1**. Centralizar el lanzamiento de la terminal en un script Bash (`bridge-popup`) que el servidor invoque. Esto permite al usuario depurar el pop-up ejecutándolo manualmente y nos da más control sobre el escape de caracteres. Además, cambiaremos `exec` por `spawn` para evitar problemas con contenidos largos.

## Risks
- Seguir dependiendo de Alacritty (pero está confirmado que existe).

## Ready for Proposal
Yes — Procedemos a T3 para diseñar el script de pop-up y la refactorización del servidor.
