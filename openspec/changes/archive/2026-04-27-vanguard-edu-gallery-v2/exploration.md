# Exploration: vanguard-edu-gallery

### Current State
El ecosistema cuenta con bases sólidas en React/Tailwind y capacidades de Three.js. Existen ejemplos de alta fidelidad como `chromatica-lab` y `cosmos-daily` que usan interacciones fluidas. Sin embargo, no hay un patrón específico de "Galería de Educación" que combine la sobriedad académica con la vanguardia estética.

### Affected Areas
- `openspec/changes/vanguard-edu-gallery/` — {Contenedor de artefactos del flujo}
- `src/components/Gallery/` — {Nuevos componentes inmersivos}
- `src/theme/` — {Nuevos tokens de la atmósfera "Art Gallery"}

### Approaches
1. **The Bauhaus Digital (Minimalismo Puro)**
   - **Descripción**: Uso extremo de espacios en blanco, tipografía Display de gran tamaño y una rejilla asimétrica.
   - Pros: Máxima legibilidad, sensación de "exclusividad" y claridad.
   - Cons: Puede sentirse "fría" si no se maneja bien la micro-interacción.
   - Effort: Low

2. **The Immersive Node (Three.js Focus)**
   - **Descripción**: Una constelación 3D de proyectos donde el usuario navega físicamente entre conceptos educativos.
   - Pros: Impacto visual total, refuerza el concepto de "vanguardia".
   - Cons: Mayor carga cognitiva y tiempo de carga inicial.
   - Effort: High

3. **Hybrid Curated Flow (Recomendado)**
   - **Descripción**: Una landing page editorial (Bauhaus style) que actúa como curaduría, con transiciones líquidas (Framer Motion) hacia "cápsulas inmersivas" (Three.js) para proyectos destacados.
   - Pros: Equilibra la usabilidad con el factor "wow". Menor carga cognitiva que el 3D total.
   - Effort: Medium

### Recommendation
Se recomienda el **Enfoque 3 (Hybrid Curated Flow)**. Usaremos una paleta inspirada en "Conceptual White" (Blancos cálidos, negros profundos y un acento neón sutil para representar la "chispa" de la innovación).

### Risks
- **Accesibilidad**: Las galerías vanguardistas suelen sacrificar legibilidad por estética; debemos asegurar APCA Lc ≥ 75.
- **Performance**: El uso de Three.js debe ser lazy-loaded para no penalizar la entrada a la galería.

### Ready for Proposal
Yes. El orquestador puede proceder a **T3: Idear (Variantes y Selección)**.
