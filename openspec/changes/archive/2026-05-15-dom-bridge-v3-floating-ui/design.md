# Design: dom-bridge-v3-floating-ui

## Technical Approach
Sustitución de `notify-send` por un comando de ejecución de terminal (`alacritty`). El servidor actuará como disparador de la UI. Se delegará la gestión de la ventana al gestor de ventanas (Hyprland) mediante reglas de clase.

## Architecture Decisions

| Decisión | Elección | Razón |
|----------|----------|-------|
| **Contenedor de UI** | Alacritty Pop-up | Proporciona una interfaz rica, scroll y persistencia controlada por el usuario. |
| **Integración WM** | Hyprland Window Rules | Garantiza que la terminal se abra en modo flotante y centrada, evitando el modo tiling por defecto. |
| **Persistencia Temporal** | `/tmp/dom-bridge-last.txt` | Facilita la lectura del contenido desde el proceso de la terminal sin pipeos complejos de string. |

## Data Flow
```
[Server] --(write)--> [/tmp/dom-bridge-last.txt]
   │
   └─(spawn)─> [alacritty --class dom-bridge-pop -e bash -c "..."]
                 │
                 └─> [Display Text]
                 │
                 └─> [Wait for Key]
```

## File Changes
| File | Action | Description |
|------|--------|-------------|
| `dom-bridge-cli/server/bridge-server.js` | Modify | Cambiar lógica de `sendNotification` final por lanzamiento de Alacritty. |
| `~/.config/hypr/hyprland.conf` | Modify | Añadir `windowrule = float, ^(dom-bridge-pop)$` (via Omarchy). |

## Testing Strategy
- **Prueba Visual**: Ejecutar una captura y verificar que la terminal se abra en el centro de la pantalla y sea flotante.
- **Prueba de Persistencia**: Verificar que la terminal no se cierre sola tras N segundos.
