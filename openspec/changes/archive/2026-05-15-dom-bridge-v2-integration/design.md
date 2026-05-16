# Design: dom-bridge-v2-integration

## Technical Approach
Evolución del servidor Node.js de un "almacén pasivo" a un "orquestador activo". Se integrará el módulo `child_process` para manejar la ejecución de la CLI y el sistema de notificaciones de forma asíncrona.

## Architecture Decisions

| Decisión | Elección | Razón |
|----------|----------|-------|
| **Orquestación** | Node.js `exec` / `spawn` | Permite integrar herramientas de sistema (gemini, notify-send) sin añadir dependencias externas. |
| **Feedback** | `notify-send` | Herramienta estándar en Linux (especialmente CachyOS/Arch) para comunicación visual fuera de la terminal. |
| **Ciclo de Vida** | Systemd User Service | Garantiza que el servidor esté siempre disponible tras el login. |

## Data Flow
```
[Firefox] --(POST)--> [Bridge Server]
                         │
                         ├─> [Write context.md]
                         │
                         ├─> [Spawn: gemini "resume..."]
                         │      │
                         │      └─> [stdout (Respuesta)]
                         │             │
                         └─────────────┴─> [Exec: notify-send]
```

## File Changes
| File | Action | Description |
|------|--------|-------------|
| `dom-bridge-cli/server/bridge-server.js` | Modify | Añadir lógica de ejecución de IA y notificaciones. |
| `dom-bridge-cli/install.sh` | Modify | Mejorar el setup de systemd para persistencia. |

## Testing Strategy
- **Prueba de Integración**: Simular un `POST` con `curl` y verificar que aparezca la notificación en el escritorio.
- **Prueba de Autostart**: Reiniciar sesión de usuario y verificar `systemctl --user status dom-bridge`.
