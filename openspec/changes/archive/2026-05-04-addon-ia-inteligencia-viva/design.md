# Design: addon-ia-inteligencia-viva

## Technical Approach
Implementar la variante "Ecosistema Fluido" utilizando un único archivo `producto-final/index.html` para maximizar la cohesión de los filtros SVG y las animaciones de CSS. Se utilizará Tailwind CSS para el layout y utilidades de espaciado, complementado con un bloque de estilos personalizados para la lógica de "Liquid Glass" y animaciones orgánicas.

## Architecture Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| **Rendering Engine** | Single File HTML + Tailwind | Garantiza que los filtros SVG (`feDisplacementMap`) funcionen de forma consistente sin problemas de re-renderizado de componentes. |
| **Styling** | Vanilla CSS (Glass Logic) + Tailwind | Tailwind gestiona el layout asimétrico eficientemente; CSS puro maneja los filtros de cristal complejos que Tailwind no soporta nativamente. |
| **Asset Strategy** | Local assets (ADDONAI/) | Uso de los logos originales para garantizar la autenticidad de la marca y control de contraste. |
| **Motion** | CSS Keyframes (`animate-blob`) | Bajo impacto en CPU comparado con JS-based motion, ideal para fondos persistentes. |

## Data Flow
El contenido textual extraído se inyecta estáticamente en el DOM. La "Inteligencia Viva" se manifiesta visualmente a través del scroll parallax sutil y la interacción con los "blobs" de fondo.

```
[User Scroll] ──→ [Parallax Layers] ──→ [Glass Refraction Filter]
      │                                            │
      └──────────→ [Opacity/Blur Tweaks] ──────────┘
```

## File Changes

| File | Action | Description |
|------|--------|-------------|
| `producto-final/index.html` | Create | Archivo principal de la solución "Inteligencia Viva". |
| `DESIGN.md` | Modify | Actualizar sección 4 con los nuevos tokens de atmósfera detectados. |

## Interfaces / Contracts
Se utilizará un sistema de clases semánticas:
- `.glass`: Contenedor con refracción y desenfoque.
- `.iridescent-text`: Texto con gradiente animado.
- `.organic-blob`: Elementos de fondo con animación fluida.

## Testing Strategy

| Layer | What to Test | Approach |
|-------|-------------|----------|
| Visual | APCA Contrast | Ejecutar `apca-check` en los pares de texto crítico/fondo. |
| UX | Responsive Flow | Verificar el layout asimétrico en viewports móviles (375px). |
| Performance | Render Stress | Monitorear FPS durante el scroll con múltiples filtros activos. |

## Migration / Rollout
No requiere migración. Es una entrega *greenfield* en el directorio `producto-final/`.

## Open Questions
- [ ] ¿Es necesario soporte para navegadores antiguos que no soportan `backdrop-filter`? (Asumido: No, el target es moderno/iOS style).
