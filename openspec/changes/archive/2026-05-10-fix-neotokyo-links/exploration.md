## Exploration: fix-neotokyo-links

### Current State
La aplicación `artifacts/html/neotokyo-writer.html` utiliza enlaces de `unpkg.com` para React y ReactDOM 19. Estos enlaces están fallando debido a que el navegador detecta un tipo MIME `text/plain` (posiblemente un error 404 o una página de ayuda de unpkg servida como texto) en lugar de `application/javascript`.

### Affected Areas
- `artifacts/html/neotokyo-writer.html`: Los tags `<script>` en el head.

### Approaches
1. **Cambiar a CDNs Alternativos (cdnjs/esm.sh)** — Usar URLs más estables y específicas de versión.
   - Pros: Mayor fiabilidad, rutas UMD probadas.
   - Cons: Dependencia externa (sigue existiendo, pero es mejor).
   - Effort: Low

2. **Bundling local** — Descargar los archivos JS al proyecto.
   - Pros: Funciona offline.
   - Cons: Rompe la naturaleza de "Ephemeral App" de un solo archivo portable.
   - Effort: Medium

### Recommendation
Se recomienda el **Enfoque 1** usando `cdnjs` con versiones fijas (19.0.0). Esto resuelve el error de MIME type y asegura que la app cargue incluso con restricciones de seguridad de navegación local.

### Risks
- Ninguno significativo. La red sigue siendo necesaria, pero los enlaces serán correctos.

### Ready for Proposal
Yes.
