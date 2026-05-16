# Design: dom-bridge-v4-ui-debug

## Technical Approach
Desacoplamiento de la lógica de visualización mediante la creación de un script Bash dedicado. Refactorización del servidor Node.js para usar `spawn` y manejo de streams, eliminando el uso de strings de shell para contenidos de IA.

## Architecture Decisions

| Decisión | Elección | Razón |
|----------|----------|-------|
| **Visualización** | `bridge-popup` (Bash) | Aísla el lanzamiento de la terminal, facilita el escape de caracteres y permite depuración manual. |
| **Integración IA** | `gemini < file` | Método más robusto para inyectar grandes volúmenes de texto a la IA. |
| **Ejecución Node** | `child_process.spawn` | Evita límites de buffer de `exec` y proporciona mejor control sobre procesos hijos. |

## Data Flow
```
[Server] ───(write)───> [/tmp/dom-bridge-input.txt]
   │
   ├─(spawn: gemini < input.txt) ───(stdout)───> [/tmp/dom-bridge-last.txt]
   │                                               │
   └───────────────(spawn: bridge-popup last.txt) <┘
```

## File Changes
| File | Action | Description |
|------|--------|-------------|
| `dom-bridge-cli/cli/bridge-popup` | Create | Script para lanzar Alacritty con la clase correcta. |
| `dom-bridge-cli/server/bridge-server.js` | Modify | Refactorizar `runAIProcess` y `launchPopUp`. |
| `dom-bridge-cli/install.sh` | Modify | Instalar el nuevo script `bridge-popup`. |

## Testing Strategy
1. **Manual**: `./dom-bridge-cli/cli/bridge-popup README.md` -> Debe abrir terminal flotante.
2. **Integration**: Capturar página larga -> Verificar respuesta completa en terminal flotante.
