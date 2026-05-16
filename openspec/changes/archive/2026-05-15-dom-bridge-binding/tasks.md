# Tasks: dom-bridge-binding

## Phase 1: Preparation
- [x] 1.1 Crear backup de `~/.config/hypr/bindings.lua`.

## Phase 2: Implementation
- [x] 2.1 Modificar `~/.config/hypr/bindings.lua`:
    - Comentar/Eliminar la línea de ChatGPT (`SUPER + SHIFT + A`).
    - Añadir `hl.unbind("SUPER + SHIFT + A")`.
    - Añadir `o.bind("SUPER + SHIFT + A", "IA Ask", "bridge-ask")`.
    - Añadir `o.bind("SUPER + SHIFT + K", "IA Clip", "bridge-clip")`.

## Phase 3: Validation
- [x] 3.1 Ejecutar `hyprctl reload`.
- [x] 3.2 Verificar errores con `hyprctl configerrors`.
