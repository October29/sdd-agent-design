# Proposal: fix-neotokyo-links

## Intent
Corregir el bloqueo de carga de React y ReactDOM en el archivo `neotokyo-writer.html` causado por errores de tipo MIME en el CDN `unpkg.com`.

## Scope

### In Scope
- Actualizar los enlaces de React y ReactDOM a `cdnjs` (Cloudflare).
- Fijar la versión a `19.0.0` para mayor estabilidad.
- Asegurar que la aplicación cargue correctamente (quitar pantalla negra).

### Out of Scope
- Rediseñar la app.
- Cambiar la lógica de autoguardado.

## Approach
Se reemplazarán los tags `<script>` actuales por enlaces de `cdnjs.cloudflare.com`. Se utilizarán las versiones de producción comprimidas (`.production.min.js`) para evitar problemas de desarrollo y mejorar la carga.

## Affected Areas

| Area | Impact | Description |
|------|--------|-------------|
| `artifacts/html/neotokyo-writer.html` | Modified | Cambio de URLs en los scripts del HEAD. |

## Risks
- La red debe estar disponible (riesgo bajo, igual al actual).

## Rollback Plan
Revertir a los enlaces de `unpkg` si fuera necesario (aunque fallan).

## Success Criteria
- [ ] La aplicación carga sin errores en la consola del navegador.
- [ ] El editor es visible y funcional.
