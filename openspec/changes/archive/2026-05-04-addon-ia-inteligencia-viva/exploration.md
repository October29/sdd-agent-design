## Exploration: addon-ia-inteligencia-viva

### Current State
Actualmente, existe un archivo de referencia de "oro" llamado `addon-ai-inteligencia-viva.html` que ya implementa la estética de "Inteligencia Viva". Utiliza:
- **Filtros SVG de Refracción**: `feDisplacementMap` y `feGaussianBlur` para crear el efecto de distorsión tras el cristal.
- **Organic Blobs**: Animaciones `animate-blob` con transformaciones fluidas y colores en el espectro Cyan/Purple/Blue.
- **Tonal Stacking**: Capas de `backdrop-filter: blur(28px)` con bordes sutiles y gradientes de ruido para simular textura de vidrio real.
- **Tipografía Iridiscente**: Gradientes animados en los encabezados para dar sensación de "energía" o "vida".

### Affected Areas
- `openspec/changes/addon-ia-inteligencia-viva/exploration.md` — Este documento.
- `DESIGN.md` — Se actualizarán los tokens de atmósfera para reflejar el estilo "Inteligencia Viva".
- `producto-final/index.html` — (Próximamente) El destino final de la implementación.
- `ADDONAI/` — Carpeta que contiene los activos de marca (logos) que se integrarán de forma estratégica (usando logos oscuros para contraste sobre cristal claro y logos decorativos con refracción).

### Approaches

1. **Evolutionary (Recommended)** — Tomar la estructura de `addon-ai-inteligencia-viva.html` como base técnica y refinarla con el contenido textual completo extraído de la web de Addon.ai.
   - Pros: Riesgo técnico bajo, consistencia con el estilo visual ya aprobado, aprovecha filtros SVG complejos.
   - Cons: Requiere una limpieza profunda del contenido de ejemplo para no dejar rastro de placeholders.
   - Effort: Low/Medium

2. **Component-Based React** — Migrar la lógica de CSS/SVG de `addon-ai-inteligencia-viva.html` a componentes React estilizados con Tailwind y Framer Motion para mayor control de la "Inteligencia Viva".
   - Pros: Mayor mantenibilidad, animaciones de entrada más suaves, alineado con el stack del proyecto (React).
   - Cons: Mayor tiempo de implementación inicial.
   - Effort: High

### Recommendation
Recomiendo el **Enfoque 1 (Evolutionary)** pero asegurando la modularización visual. La estética "Liquid Glass" depende críticamente de filtros SVG y clases CSS específicas que ya están validadas en el archivo de referencia. Implementar el contenido de Addon.ai siguiendo el esquema de **Layout Asimétrico** identificado permitirá que la web se sienta "profesional" y "orgánica" simultáneamente.

### Risks
- **Performance**: El uso excesivo de `backdrop-filter` y filtros SVG puede penalizar el rendimiento en dispositivos móviles. Se debe limitar el número de "blobs" animados simultáneos.
- **Accesibilidad (APCA)**: El estilo cristalino tiende a usar contrastes sutiles. Se debe garantizar que el texto principal mantenga un Lc ≥ 75 sobre los fondos dinámicos.

### Ready for Proposal
Yes — He mapeado el contenido textual a las secciones visuales (Hero, Desafíos, Solución, Pilares, Servicios, Planes) y tengo la receta técnica para el "Liquid Glass". Procederé a T3: Idear para definir la arquitectura de la información final.
