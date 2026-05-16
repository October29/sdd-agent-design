# Ideation - Addon AI Inteligencia Viva
## Variants de Solución
### Variante 1: Liquid Glass Orgánico Extremo
- 100% elementos con forma de blob orgánico (border-radius 60% 40%...)
- Todos los contenedores de contenido usan formas irregulares, no rectangulares
- Refracción SVG intensa (scale=20 en displacement map)
- Logos integrados como elementos flotantes dentro de blobs
- Fondo de blobs animados que interactúan con el scroll
- Pros: Máxima coherencia con "inteligencia viva", cristalino y orgánico
- Contras: Complejidad de layout, posible problemas de legibilidad

### Variante 2: Glass Modular Asimétrico
- Layout asimétrico con módulos rectangulares de glass con refracción
- Blobs de fondo suaves, no invasivos
- Logos en header/footer con alto contraste, decorativos en esquinas
- Texturas de ruido en todos los elementos glass
- Pros: Legibilidad alta, diseño moderno, fácil mantenimiento
- Contras: Menos orgánico que variante 1

### Variante 3: Híbrido Cristalino
- Combina blobs orgánicos para secciones principales, módulos rectangulares para contenido denso (servicios, planes)
- Refracción media (scale=12)
- Logos como marcadores de sección, flotantes con opacidad 0.1
- Fondo de gradientes iridescentes que siguen el mouse
- Pros: Balance entre organicidad y legibilidad
- Contras: Requiere JavaScript para seguir mouse

## Selección
- **Variante Seleccionada: Variante 2 (Glass Modular Asimétrico)**
- Razón: Mejor balance entre los requisitos de "inteligencia viva" (refracción, glass) y legibilidad del contenido extraído. La variante 1 es demasiado experimental, la 3 requiere JS extra. La 2 cumple con:
  - Refracción SVG real
  - Alto contraste de logos
  - Layout no monotono (asimétrico)
  - Texturas de ruido
  - Fácil implementación con HTML/CSS actual