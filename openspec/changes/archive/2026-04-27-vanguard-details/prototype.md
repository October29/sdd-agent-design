# Prototype: vanguard-edu-gallery

## 1. User Flows (Caminos Críticos)

### Flujo: Descubrimiento de Proyecto Vanguardista
1. **Entrada**: El usuario llega a la landing y ve una intro tipográfica minimalista.
2. **Acción**: Hace scroll y explora la `BentoGrid`. Las tarjetas reaccionan a su paso (parallax suave).
3. **Respuesta**: Al hacer click en un proyecto destacado, la tarjeta se expande (Layout Animation) para ocupar toda la pantalla.
4. **Cierre**: El usuario interactúa con la cápsula inmersiva y regresa a la galería principal.

## 2. Composición de Módulos
- **MainGallery (Container)**: Gestiona el estado de filtrado y el proyecto seleccionado.
  - **HeroSection**: Intro con tipografía Display.
  - **BentoGrid (Layout)**: Mapea la lista de proyectos.
    - **FluidCard (Component)**: Representación visual de cada proyecto.
- **ProjectViewer (Modal/Portal)**: Capa superior para visualización detallada.
  - **ThreeCanvas (Module)**: Renderizado 3D si el proyecto es `visualType: '3d'`.

## 3. Estructura de Interfaz (Wireframe)
```text
+---------------------------------------+
|  [Logo]              [Menu / Filter]  |
+---------------------------------------+
|                                       |
|      THE VANGUARD GALLERY             |
|      OF FUTURE LEARNING               |
|                                       |
+-------------------+-------------------+
|                   |                   |
|   [ Featured ]    |   [ Project A ]   |
|   [   Big Card ]  |                   |
|                   +-------------------+
|                   |                   |
|                   |   [ Project B ]   |
+-------------------+-------------------+
|   [ Project C ]   |   [ Project D ]   |
+-------------------+-------------------+
```

## 4. Checklist de Interacciones Clave
- [ ] Implementar `AnimatePresence` para entradas/salidas de modal.
- [ ] Validar que el scroll no se bloquee de forma molesta.
- [ ] Asegurar que el contraste APCA se mantenga en las superposiciones.

## 5. Gate Habilitado
- [x] T4: Prototipar completado. Habilita T4: Tasks (Composición/Módulos).
