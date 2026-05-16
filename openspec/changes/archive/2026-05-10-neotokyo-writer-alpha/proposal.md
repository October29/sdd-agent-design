# Proposal: neotokyo-writer-alpha

## Intent
Elevar el prototipo a versión Alpha implementando herramientas de inmersión total (Focus Mode), expresión creativa (Rich Text) y personalización visual (Themes).

## Scope

### In Scope
- **Modo Focus**: Un estado "zen" que oculta toda la UI del navegador y de la app, dejando solo el texto y un contador de palabras sutil.
- **Rich Media & Formatting**: Soporte visual para Negrita, Cursiva, Enlaces, Imágenes y GIFs.
- **Dynamic Themes**: Selector de al menos 3 paletas de colores (Cian, Verde, Rojo) que afecten a toda la interfaz.
- **Word Counter**: Indicador en tiempo real en la esquina inferior derecha.

### Out of Scope
- Gestión de múltiples archivos/carpetas real (sigue siendo borrador único).
- Exportación a PDF (Alpha se centra en la escritura).

## Approach
Se refactorizará el archivo único para usar **CSS Custom Properties** (Variables) vinculadas a un estado de React. Se utilizará un sistema de "Layers" para el editor: la capa de escritura (textarea transparente) y la capa de renderizado (overlay) para mostrar el formato en tiempo real.

## Affected Areas

| Area | Impact | Description |
|------|--------|-------------|
| `artifacts/html/neotokyo-writer.html` | High | Reescritura de estilos y lógica de renderizado. |
| `DESIGN.md` | Medium | Adición de los esquemas cromáticos de la Alpha. |

## Risks

| Risk | Likelihood | Mitigation |
|------|------------|------------|
| Desalineación de Texto | Med | Asegurar que el overlay y el textarea compartan exactamente el mismo font-size, line-height y padding. |
| Performance en Mobile | Low | Las transiciones CSS se mantendrán optimizadas para GPU. |

## Rollback Plan
El archivo `neotokyo-writer.html` anterior está respaldado en el historial de git/mensajes.

## Success Criteria
- [ ] El Modo Focus se activa/desactiva con un solo clic o tecla.
- [ ] El cambio de tema es instantáneo y afecta a los brillos neón.
- [ ] Las palabras se cuentan correctamente y se muestran discreta pero legiblemente.
