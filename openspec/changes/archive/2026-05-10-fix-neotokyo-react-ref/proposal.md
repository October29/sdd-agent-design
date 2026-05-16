# Proposal: fix-neotokyo-react-ref

## Intent
Corregir el error `React is not defined` mediante el uso de una versión de React que soporte variables globales (UMD) de forma nativa y robusta.

## Scope

### In Scope
- Cambiar las dependencias de React y ReactDOM a la versión **18.3.1**.
- Actualizar los enlaces de cdnjs para apuntar a los archivos `umd`.
- Asegurar que la aplicación inicie correctamente y cargue los componentes de React.

### Out of Scope
- Implementar React 19 mediante configuraciones complejas de módulos.

## Approach
Reemplazar las URLs de React 19 (que carecen de UMD) por URLs de React 18.3.1 UMD en `neotokyo-writer.html`.

## Affected Areas

| Area | Impact | Description |
|------|--------|-------------|
| `artifacts/html/neotokyo-writer.html` | Modified | Scripts en el HEAD. |

## Risks
- La versión 18 es ligeramente distinta en el método de renderizado inicial (`createRoot`), pero como ya usamos React 18+ syntax en el código anterior, la compatibilidad es total.

## Success Criteria
- [ ] La consola del navegador no muestra `ReferenceError: React is not defined`.
- [ ] La interfaz "NeoTokyo Writer" se renderiza completamente.
