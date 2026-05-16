# Exploration: dom-bridge-v3-floating-ui

## Current State
La V2 usa `notify-send` para mostrar respuestas, pero el usuario reporta que las notificaciones no llegan o son insuficientes. El entorno detectado es **Hyprland** en **CachyOS**, con **Alacritty** y **Kitty** instalados.

## Affected Areas
- `dom-bridge-cli/server/bridge-server.js`: Debe cambiar `notify-send` por el lanzamiento de un emulador de terminal.
- `~/.config/hypr/hyprland.conf` (via Omarchy): Añadir regla para que la ventana de respuesta sea flotante.
- `dom-bridge-cli/install.sh`: Actualizar para incluir la configuración de la terminal.

## Approaches
### 1. Terminal Alacritty con Clase Específica (Recomendada)
- **Comando**: `alacritty --class dom-bridge-pop -e bash -c "cat /tmp/answer.txt; read"`
- **Pros**: Muy ligero, permite colores ANSI, scroll y el usuario decide cuándo cerrar. Al usar una clase específica (`dom-bridge-pop`), podemos forzar que sea flotante en Hyprland sin afectar a otras terminales.
- **Cons**: Depende de tener Alacritty instalado (confirmado que está).
- **Effort**: Medium.

### 2. Kitty Pop-up
- **Comando**: `kitty --class dom-bridge-pop ...`
- **Pros**: Kitty tiene excelentes capacidades de renderizado.
- **Cons**: Ligeramente más pesado que Alacritty para un pop-up rápido.
- **Effort**: Medium.

### 3. Script Wrapper "Pop-up"
- **Idea**: Crear un pequeño script bash que se encargue de formatear la salida y esperar la entrada.
- **Pros**: Limpia el código del servidor Node.
- **Effort**: Low.

## Recommendation
Se recomienda la **Opción 1** integrando **Alacritty**. Usaremos `omarchy` para registrar una `windowrule` en Hyprland que haga que `dom-bridge-pop` sea flotante, centrada y con un tamaño específico (ej. 600x400).

## Risks
- Si el usuario cambia de terminal predeterminada, el comando podría fallar (usaremos la ruta absoluta o verificaremos existencia).
- Problemas de "escape" de caracteres en el comando `bash -c`.

## Ready for Proposal
Yes — Procedemos a T3 para diseñar la lógica del servidor V3 y las reglas de Hyprland.
