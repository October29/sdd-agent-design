## Exploration: neotokyo-writer-alpha

### Current State
El prototipo actual tiene una estructura sólida en React 18.3.1 con Tailwind CSS. Ya existe un rudimento de "modo concentración" que oculta elementos básicos, pero el usuario requiere un "Modo Focus" más extremo y métricas más integradas. No existe un sistema de cambio de paleta.

### Affected Areas
- `artifacts/html/neotokyo-writer.html`: Reestructuración del CSS para soportar variables dinámicas y actualización de componentes UI.
- `DESIGN.md`: Definición de múltiples paletas (Cyber Red, Glitch Green, Deep Void).

### Approaches
1. **Dynamic CSS Variables + Tailwind** — Definir colores base en el `:root` de CSS y usar clases de Tailwind que referencien estas variables.
   - Pros: Cambio de tema instantáneo sin recargar, código limpio.
   - Cons: Requiere configuración manual de colores en Tailwind.
   - Effort: Low

2. **Regex-based Markdown Preview** — Mejorar el parser actual para soportar `*cursiva*`, `**negrita**` y `[enlace](url)`.
   - Pros: Mantiene la app ligera y portable.
   - Cons: No es un editor WYSIWYG real, pero cumple con la estética cyberpunk.
   - Effort: Medium

### Recommendation
Se recomienda el uso de **CSS Variables** para las paletas de colores. Para el Modo Focus, se implementará un estado global que aplique una clase `.focus-mode` al contenedor principal, gestionando opacidades y visibilidad mediante CSS transitions.

### Risks
- **Contraste Dinámico**: Cambiar colores al vuelo podría violar las reglas APCA si las paletas no están pre-validadas.
- **Complejidad del Cursor**: En un editor basado en `textarea`, aplicar estilos de negrita/cursiva visualmente requiere un overlay (como el de los wikilinks), lo cual es complejo de alinear perfectamente.

### Ready for Proposal
Yes.
