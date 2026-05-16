# Design: neotokyo-writer-alpha

## Technical Approach
Implementación de un motor de tematización basado en variables CSS (`--accent`, `--bg-glow`) controlado por el estado de React. Se utilizará un sistema de capas sincronizadas para el editor para permitir renderizado de estilos sin perder la funcionalidad nativa de un `textarea`.

## Architecture Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| **Theming** | CSS Variables | Permite cambios globales de color sin re-renderizar componentes individuales de Tailwind. |
| **Rich Text** | Layered Overlay | Un `textarea` transparente sobre un `div` de renderizado asegura que el cursor y el teclado funcionen nativamente mientras se ven estilos Markdown. |
| **Focus Mode** | Body-class toggle | Aplicar una clase al body permite usar selectores descendentes (`.focus-mode .header { display: none }`) para una gestión limpia. |

## UI Color Palettes

```javascript
const PALETTES = {
  cyan: { accent: '#00f3ff', glow: 'rgba(0, 243, 255, 0.4)' },
  green: { accent: '#00ff41', glow: 'rgba(0, 255, 65, 0.4)' },
  red: { accent: '#ff0055', glow: 'rgba(255, 0, 85, 0.4)' }
};
```

## Data Flow (Rich Text)
1. User types in `textarea`.
2. `onChange` updates `content` state.
3. `DisplayLayer` (overlay) takes `content`.
4. Regex parser converts Markdown patterns to Styled HTML spans.
5. Overlay renders spans with exactly the same metrics as textarea.

## File Changes
- `artifacts/html/neotokyo-writer.html`: Refactor completo de estilos y lógica de editor.
- `DESIGN.md`: Documentación de los nuevos tokens Alpha.

## Testing Strategy
- **Visual Sync**: Verificar que el texto renderizado en el overlay no se desplace respecto al textarea al escribir párrafos largos.
- **Theme persistence**: Asegurar que el tema elegido se guarde en `localStorage`.
