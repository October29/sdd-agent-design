# Design: neotokyo-writer

## Technical Approach
Implementación de una Single Page Application (SPA) efímera en un único archivo HTML. Se utiliza React 19 para la gestión de la interfaz y Tailwind CSS para el estilado basado en tokens NeoTokyo. La lógica de negocio (autoguardado, hipertexto) se encapsula en hooks personalizados.

## Architecture Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| **Framework** | React 19 (CDN) | Facilita la reactividad del editor y la gestión de estados complejos como el hipertexto. |
| **Estilado** | Tailwind CSS | Permite iteración rápida de la estética cyberpunk con utilidades de gradientes, blur y sombras. |
| **Persistencia** | LocalStorage | Suficiente para un prototipo; elimina la necesidad de backend y latencia de red. |
| **Parsing** | Regex + Markdown Lite | Un parser ligero permite renderizar [[wikilinks]] y media sin librerías pesadas. |

## Data Flow
```mermaid
graph TD
    A[User Input] --> B[React State]
    B --> C[Debounced Effect]
    C --> D[LocalStorage Save]
    B --> E[Render Preview]
    E --> F[Hypertext Parser]
    F --> G[DOM Output]
```

## File Changes

| File | Action | Description |
|------|--------|-------------|
| `artifacts/html/neotokyo-writer.html` | Create | Aplicación principal autogestionada. |
| `DESIGN.md` | Modify | Adición de tokens de atmósfera NeoTokyo. |

## Interfaces / Contracts
```javascript
// Estructura del Estado
const [document, setDocument] = useState({
  title: "Untitled NeoTokyo",
  content: "",
  settings: { concentrationMode: false },
  lastSaved: null
});
```

## Testing Strategy
| Layer | What to Test | Approach |
|-------|-------------|----------|
| Visual | APCA Contrast | Manual check con script `apca-check`. |
| Logic | Wikilink detection | Unit tests mocked en consola. |
| Persistence | Autosave | Verificación de `localStorage` tras 5s. |

## Migration / Rollout
No migration required. New standalone artifact.
