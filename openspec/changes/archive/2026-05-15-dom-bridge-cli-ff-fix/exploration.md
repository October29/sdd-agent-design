# Exploration: dom-bridge-cli-ff-fix

## Current State
La extensión de Firefox utiliza `background.service_worker`, que es el estándar de Manifest V3 para Chrome. Sin embargo, Firefox aún no habilita por defecto los service workers para extensiones en todas sus versiones de soporte MV3, prefiriendo el uso de "non-persistent background pages" definidas mediante `background.scripts`.

## Affected Areas
- `dom-bridge-cli/extension/manifest.json` — Debe cambiarse la definición de `background`.

## Approaches
### 1. Migrar a background.scripts (Recomendada)
- **Cambio**: Reemplazar `"service_worker": "background.js"` por `"scripts": ["background.js"]`.
- **Pros**: Resuelve el error reportado por el usuario de forma directa y es el estándar actual de Firefox para MV3.
- **Cons**: Ninguno para el flujo actual.
- **Effort**: Low.

### 2. Polyfill / Dual Manifest
- **Idea**: Mantener ambos.
- **Cons**: Manifest V3 no permite ambos campos simultáneamente; causaría errores de validación.

## Recommendation
Se recomienda la **Opción 1**. Es la solución oficial recomendada por Mozilla para extensiones que no requieren específicamente la arquitectura de service worker de Chrome y que deben funcionar en Firefox MV3 hoy.

## Risks
Ninguno identificado. El código en `background.js` es compatible con ambos modelos (event-based).

## Ready for Proposal
Yes — Procedemos a T3 para formalizar el cambio en la especificación.
