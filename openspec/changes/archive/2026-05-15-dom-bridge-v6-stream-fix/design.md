# Design: dom-bridge-v6-stream-fix

## Technical Approach
Eliminación del servidor de la ruta crítica de visualización. `bridge-ask` se convierte en un cliente inteligente que lanza una terminal y la conecta directamente al binario `gemini`.

## Architecture Decisions
| Decisión | Elección | Razón |
|----------|----------|-------|
| **Streaming** | Pipe directo (`gemini`) | Permite ver la respuesta mientras se genera, eliminando esperas y problemas de archivos. |
| **Control UI** | `bridge-ask` (Bash) | El control total sobre el proceso del usuario garantiza que la terminal se abra y se cierre correctamente. |

## Data Flow
```
[bridge-ask] -> [Alacritty (Class: dom-bridge-pop)]
                     │
                     ├─> [gum input] ──> [prompt]
                     │
                     └─> [gemini <prompt>] ──> [Stdout: respuesta en vivo]
```

## Testing Strategy
1. **Verificación Directa**: `bridge-ask` debe mostrar la salida de la IA en la ventana donde escribiste.
2. **Stress Test**: Consultar un prompt largo y verificar que el scroll funciona y que el texto no se corta.
