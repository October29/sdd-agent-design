# Design: dom-bridge-v5-power-user

## Technical Approach
Expansión de la API del servidor para soportar entradas arbitrarias. Implementación de clientes Bash que capturan el estado del sistema (portapapeles) y el input del usuario (`gum`) para enviarlos al servidor.

## Architecture Decisions

| Decisión | Elección | Razón |
|----------|----------|-------|
| **Captura Clipboard** | `wl-paste` | Estándar de facto en Wayland para leer el portapapeles desde scripts. |
| **Input UI** | `gum input` | Proporciona una interfaz de entrada profesional (placeholder, colores, validación) dentro de una terminal ligera. |
| **Protocolo** | HTTP POST JSON | Mantiene la simplicidad del servidor y facilita la comunicación desde curl. |

## New Interfaces (POST /ask)
```json
{
  "prompt": "string (la duda del usuario)",
  "context": "string (opcional, ej: contenido del clipboard)",
  "source": "string (identificador: CLIPBOARD | MANUAL)"
}
```

## File Changes
| File | Action | Description |
|------|--------|-------------|
| `dom-bridge-cli/cli/bridge-clip` | Create | Script para enviar clipboard al servidor. |
| `dom-bridge-cli/cli/bridge-ask` | Create | Script para abrir input y enviar consulta al servidor. |
| `dom-bridge-cli/server/bridge-server.js` | Modify | Implementar `/ask` y modularizar `runAIProcess`. |
| `dom-bridge-cli/install.sh` | Modify | Registrar los nuevos comandos. |

## Testing Strategy
- **Manual Clip**: Copiar texto -> `bridge-clip` -> Verificar pop-up de resumen.
- **Manual Ask**: `bridge-ask` -> Escribir pregunta -> Verificar pop-up de respuesta personalizada.
