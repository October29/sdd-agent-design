## Exploration: fix-neotokyo-react-ref

### Current State
Se confirmó que React 19 ha eliminado oficialmente el soporte para compilaciones UMD (Universal Module Definition). Los archivos disponibles en cdnjs para la v19 están en formato CJS (CommonJS), los cuales no exponen las variables globales `React` y `ReactDOM` cuando se cargan vía `<script>`. Esto causa el `ReferenceError` reportado.

### Affected Areas
- `artifacts/html/neotokyo-writer.html`: Configuración de dependencias en el `<head>`.

### Approaches
1. **Downgrade a React 18.3.1** — Esta es la última versión que soporta UMD oficialmente.
   - Pros: Solución inmediata, compatible con la estructura actual de variables globales, máxima estabilidad para "single-file apps".
   - Cons: No se usan las "últimas" características de la v19 (innecesarias para este prototipo).
   - Effort: Very Low

2. **Migrar a ES Modules (ESM)** — Usar `type="module"` y un CDN como `esm.sh`.
   - Pros: Se mantiene en React 19.
   - Cons: Requiere cambios significativos en cómo Babel procesa el script inline y cómo se importan las dependencias, aumentando la complejidad del archivo único.
   - Effort: Medium

### Recommendation
Se recomienda el **Enfoque 1 (Downgrade a 18.3.1)**. Para una aplicación efímera cuyo objetivo es la estética y la funcionalidad de escritura, la estabilidad del modelo global de React 18 es superior a la complejidad de configurar ESM en un solo archivo local.

### Risks
- Ninguno. React 18.3.1 es extremadamente estable y soporta todas las APIs utilizadas en el código (useState, useEffect, useMemo, useRef).

### Ready for Proposal
Yes.
