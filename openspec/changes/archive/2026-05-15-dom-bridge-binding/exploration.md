# Exploration: dom-bridge-binding

## Current State
`bindings.lua` tiene `SUPER + SHIFT + A` asignado a ChatGPT (web app). Los binarios `bridge-ask` y `bridge-clip` están correctamente instalados en `/usr/local/bin/`.

## Approaches
### 1. Reemplazar ChatGPT (Recomendada)
- **Cambio**: `hl.unbind("SUPER + SHIFT + A")` y luego asignar `o.bind("SUPER + SHIFT + A", "IA Ask", "bridge-ask")`.
- **Pros**: Es el atajo más intuitivo para "Ask". El bridge-ask es superior a la web app porque se integra con el clipboard y el sistema.
- **Cons**: El usuario pierde el acceso rápido a la web de ChatGPT (aunque puede usar la IA del sistema).

### 2. Atajo Alternativo (`SUPER + SHIFT + I`)
- **Cambio**: `o.bind("SUPER + SHIFT + I", "IA Ask", "bridge-ask")`.
- **Pros**: Sin conflictos. "I" de Inteligencia/Input.
- **Effort**: Low.

## Recommendation
Se recomienda la **Opción 1** (Reemplazar) con la adición de un atajo para el portapapeles (`bridge-clip`) en `SUPER + SHIFT + K` (por Clipboard/Klip).

## Ready for Proposal
Yes — Pasamos a T3 para formalizar el ajuste de configuración.
