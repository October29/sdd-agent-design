# Tasks: neotokyo-writer

## Phase 1: Foundation & Design
- [x] 1.1 Definir tokens de atmósfera "NeoTokyo Night" en `DESIGN.md`.
- [x] 1.2 Crear `artifacts/html/neotokyo-writer.html` con scaffolding React 19 y Tailwind CSS.

## Phase 2: Core Editor Logic
- [x] 2.1 Implementar componente `Editor` con soporte para Markdown y auto-focus.
- [x] 2.2 Implementar hook de `useAutosave` vinculado a `localStorage`.
- [x] 2.3 Implementar parser de `[[Wikilinks]]` para navegación interna (mocked).
- [x] 2.4 Implementar renderizado de imágenes y GIFs (`![alt](url)`).

## Phase 3: UI Components & Concentration
- [x] 3.1 Crear Sidebar para gestión de documentos y Toolbar flotante.
- [x] 3.2 Implementar Modo Concentración (ocultar UI no esencial vía CSS/State).
- [x] 3.3 Aplicar estética Neotokyo: sombras neón, bordes cristalinos y fuentes mono.

## Phase 4: Verification & Polish
- [x] 4.1 Validar contraste APCA Lc ≥ 75 en textos de cuerpo.
- [x] 4.2 Verificar escenarios de `spec.md` (concentración, wikilinks, autosave).
- [x] 4.3 Ejecutar `artifact-janitor` para asegurar orden en el workspace.
