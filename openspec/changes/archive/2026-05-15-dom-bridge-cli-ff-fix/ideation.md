# Ideation: dom-bridge-cli-ff-fix

## 1. Variantes Propuestas
### [A] Compatibilidad Firefox Nativa
- **Descripción**: Ajustar el `manifest.json` para usar `background.scripts` en lugar de `service_worker`.
- **Pros**: Resolución inmediata del error.
- **Cons**: Ninguno.

## 2. Decisión y Justificación
- **Seleccionada**: Variante A.
- **Por qué**: Es la solución técnica correcta dictada por el motor de Firefox.

## 3. Gate Habilitado
- [x] T3: Idear completado. Habilita T3: Spec & Design.
