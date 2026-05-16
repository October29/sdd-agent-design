# Design: dom-bridge-binding

## Technical Approach
Modificación del archivo de configuración `bindings.lua` de Hyprland utilizando las funciones del helper `o` de Omarchy. Se aplicará un `hl.unbind` preventivo para asegurar que la nueva asignación tome precedencia.

## Architecture Decisions
| Decisión | Elección | Razón |
|----------|----------|-------|
| **Nivel de Edición** | `~/.config/hypr/bindings.lua` | Es el archivo de usuario correcto según el skill de Omarchy. |
| **Helper** | `o.bind` | Proporciona integración automática con los metadatos de Omarchy (descripción en menús). |

## File Changes
| File | Action | Description |
|------|--------|-------------|
| `~/.config/hypr/bindings.lua` | Modify | Añadir unbind de ChatGPT y nuevos binds para bridge-ask/clip. |

## Testing Strategy
- **Manual**: Guardar archivo -> Verificar recarga de Hyprland -> Probar atajos físicamente.
