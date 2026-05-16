# Ideation: dom-bridge-v6-stream-fix

## 1. Variantes Propuestas
### [A] Atomic Stream (Seleccionada)
- **Descripción**: `bridge-ask` abre Alacritty, pide input con `gum`, y luego llama a `gemini <prompt>` directamente en la sesión de la terminal.
- **Pros**: Respuesta instantánea, sin archivos temporales, sin race conditions.
- **Cons**: El servidor ya no "conoce" la respuesta para guardarla en el historial, a menos que pipeemos el resultado al servidor después.

## 2. Decisión y Justificación
- **Seleccionada**: **Variante A**.
- **Por qué**: La fiabilidad de la UI es la prioridad. La terminal abierta por el usuario debe ser el receptor directo de la salida de la IA.

## 3. Gate Habilitado
- [x] T3: Idear completado. Habilita T3: Spec & Design.
