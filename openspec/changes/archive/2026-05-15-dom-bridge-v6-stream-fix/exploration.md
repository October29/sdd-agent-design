# Exploration: dom-bridge-v6-stream-fix

## Current State
La V5 actual usa el servidor como intermediario para lanzar la UI (`bridge-popup`). Esto crea un race condition entre la escritura del archivo y el lanzamiento de Alacritty, además de ser innecesariamente complejo.

## Approaches
### 1. Terminal Activa (Pipe Directo)
- **Cambio**: El script `bridge-ask` lanzará la terminal y, dentro de *esa misma ventana*, ejecutará directamente el comando `gemini`.
- **Pros**: La respuesta llega al stdout de la terminal abierta. No hay archivos temporales ni sincronización con el servidor. El usuario ve la respuesta en tiempo real según la IA la genera (streaming).
- **Cons**: Necesitamos asegurar que `gemini` esté en el PATH del entorno de la terminal.
- **Effort**: Low.

## Recommendation
La **Opción 1** es mucho más potente y confiable. El servidor solo servirá para registrar el historial (opcional), pero la interacción será cliente-IA directa dentro de la terminal flotante lanzada por el script `bridge-ask`.

## Ready for Proposal
Yes — Pasamos a T3 para formalizar el nuevo flujo donde `bridge-ask` controla la UI y el proceso de IA de forma atómica.
