# Ideation: vanguard-edu-gallery

## 1. Variantes Propuestas

### [A] "The Curator's Journal" (Minimalismo Editorial)
- **Descripción**: Una página con scroll infinito donde cada proyecto educativo se presenta como una portada de revista de alta gama. Tipografía serif grande para headlines y sans-serif técnica para el cuerpo.
- **Pros**: Navegación familiar, excelente para SEO y accesibilidad.
- **Cons**: Menor factor "wow" inicial; puede sentirse como un blog de lujo.

### [B] "The Learning Void" (Abstracción Espacial)
- **Descripción**: Fondo negro absoluto (#000) con esferas de luz que representan los proyectos. Al hacer click, la esfera se expande y revela el contenido mediante un efecto de cristal (glassmorphism).
- **Pros**: Altamente inmersivo, sensación de "futuro".
- **Cons**: Riesgo de alta carga cognitiva; difícil de navegar si hay muchos proyectos.

### [C] "Liquid Classroom" (Fluidez Dinámica — RECOMENDADA)
- **Descripción**: Una rejilla bento dinámica que se deforma suavemente al pasar el mouse. Los proyectos "flotan" sobre un fondo de ruido sutil. Transiciones de página tipo "Shared Layout" que mantienen el contexto visual.
- **Pros**: Se siente "viva" y moderna sin ser confusa. Muy escalable.
- **Cons**: Requiere un manejo preciso de animaciones para no marear al usuario.

## 2. Comparativa
| Criterio | Variante A | Variante B | Variante C |
|----------|------------|------------|------------|
| Viabilidad | 5 | 3 | 4 |
| Impacto UX | 3 | 5 | 5 |
| Esfuerzo   | Low | High | Medium |

## 3. Decisión y Justificación
- **Seleccionada**: **Variante C: Liquid Classroom**.
- **Por qué**: Resuelve mejor el HMW ("inmersiva pero visualmente minimalista"). Permite mostrar la "vanguardia" a través del movimiento y la interactividad fluida, manteniendo la claridad de una galería organizada.

## 4. Semillas de Lógica y Tokens
- **Atmósfera**: "Conceptual Clarity" (Limpio, fluido, sofisticado).
- **Colores**:
  - Background: `Ghost White` (#F8F9FA)
  - Text Primary: `Deep Onyx` (#1A1A1A)
  - Accent: `Electric Violet` (#8A2BE2) — Para representar la intuición.
- **Componentes**: `BentoGrid`, `FluidCard`, `SharedElementTransition`.

## 5. Gate Habilitado
- [x] T3: Idear completado. Habilita T3: Spec & Design (Lógica/Tokens).
