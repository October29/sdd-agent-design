# Tasks: neotokyo-writer-alpha

## Phase 1: Foundational Refactor
- [ ] 1.1 Convertir estilos de `neotokyo-writer.html` a variables CSS (`--accent`, `--accent-glow`).
- [ ] 1.2 Implementar hook `useTheme` para gestionar el estado de la paleta.
- [ ] 1.3 Refactorizar la estructura de capas del editor (Input vs Display).

## Phase 2: Rich Text & Media
- [ ] 2.1 Ampliar el parser de Markdown-lite para soportar `**bold**`, `*italic*` y `[link](url)`.
- [ ] 2.2 Sincronizar el scroll entre el textarea y el overlay de renderizado.
- [ ] 2.3 Implementar botón de inserción de enlaces en la toolbar flotante.

## Phase 3: Extreme Focus Mode
- [ ] 3.1 Implementar la clase `.focus-mode` con transiciones de opacidad y visibilidad.
- [ ] 3.2 Crear el contador de palabras en la esquina inferior derecha con estilo discreto.
- [ ] 3.3 Vincular tecla `Cmd/Ctrl + Shift + F` al modo focus.

## Phase 4: Verification & Polish
- [ ] 4.1 Validar que los 3 temas (Cyan, Matrix, Red) cumplan contrastes mínimos.
- [ ] 4.2 Probar inserción de imágenes pesadas y scroll performance.
- [ ] 4.3 Documentar los nuevos tokens en `DESIGN.md`.
