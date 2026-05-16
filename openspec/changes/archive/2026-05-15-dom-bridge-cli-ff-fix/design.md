# Design: dom-bridge-cli-ff-fix

## Technical Approach
Modificación quirúrgica del `manifest.json` para cumplir con los requisitos de Firefox MV3, reemplazando la arquitectura de Service Worker por Background Scripts.

## File Changes
| File | Action | Description |
|------|--------|-------------|
| `dom-bridge-cli/extension/manifest.json` | Modify | Cambiar `service_worker` por `scripts: ["background.js"]`. |

## Testing Strategy
- **Manual**: Cargar en Firefox `about:debugging` y verificar que no hay errores de instalación.
