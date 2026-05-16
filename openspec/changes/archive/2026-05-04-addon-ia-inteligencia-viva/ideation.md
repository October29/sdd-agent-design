# Ideation: addon-ia-inteligencia-viva

## 1. Variantes Propuestas

### [A] El Organismo Cristalino (Estructura Lineal Refinada)
- **Metáfora**: La web es un bloque de cristal tallado donde la información fluye por "venas" de luz.
- **Visuales**: Fondo oscuro (`gray-950`), secciones separadas por capas de cristal con `backdrop-filter` muy alto. Uso de logos de Addon.ai como marcas de agua sutiles que refractan el contenido.
- **Pros**: Estructura familiar, fácil de navegar, alto contraste para lectura técnica.
- **Cons**: Menos "viva" que otras opciones; puede sentirse estática si no hay micro-interacciones constantes.

### [B] El Ecosistema Fluido (Recommended - Estructura Dinámica)
- **Metáfora**: La IA como un fluido inteligente que conecta los servicios. Las secciones no tienen bordes rectos, sino que se funden entre sí mediante gradientes y "blobs" orgánicos que reaccionan al scroll.
- **Visuales**: Scroll parallax suave. Las tarjetas de servicio flotan en un "mar" de cristal líquido. Los logos de Addon.ai se usan como fuentes de luz que proyectan sombras iridiscentes.
- **Pros**: Cumple perfectamente con el concepto de "Inteligencia Viva". Visualmente impactante. Resuelve el dolor de "IA Experimental" mediante una estética que se siente "Premium" y "Evolucionada".
- **Cons**: Mayor complejidad técnica en la gestión de capas y rendimiento.

### [C] La Neurona de Datos (Estructura No Lineal / Nodos)
- **Metáfora**: Una red neuronal 3D (vía Three.js) donde cada punto de información es un nodo interactivo. Al hacer clic, el cristal se "expande" para revelar el contenido.
- **Visuales**: Minimalismo extremo. Fondo negro puro. Todo es luz y refracción sobre geometrías abstractas.
- **Pros**: Diferenciación radical. Posicionamiento como líder absoluto en innovación.
- **Cons**: Alta carga cognitiva para el usuario. Curva de aprendizaje para encontrar información básica (planes, contacto).

## 2. Comparativa
| Criterio | Variante A | Variante B | Variante C |
|----------|------------|------------|------------|
| Viabilidad | 5 | 4 | 3 |
| Impacto UX | 3 | 5 | 4 |
| Esfuerzo   | Low | Medium | High |

## 3. Decisión y Justificación
- **Seleccionada**: **Variante B: El Ecosistema Fluido**
- **Por qué**: Logra el equilibrio perfecto entre la **robustez técnica** (necesaria para clientes corporativos) y la **fluidez orgánica** (Inteligencia Viva). Resuelve el HMW al presentar a Addon.ai no como una empresa de software rígido, sino como un socio adaptable. La estética *Liquid Glass* se integra no como adorno, sino como la infraestructura misma de la información.

## 4. Plan de Activos Visuales
- **Logotipos**: 
    - `Logo_horizontal_negro_AOIA001.png` para el Sticky Header (sobre cristal claro).
    - `Logo_cuadrado_principal_AOIA001.png` como elemento decorativo en el Hero con filtro de refracción.
- **Imágenes**: 
    - Texturas de cristal macro (Unsplash: "glass texture", "prism refraction").
    - Visualizaciones de datos abstractas en azul/cyan (Pollinations: "Abstract neural network, liquid glass style, cyan and purple lighting, 8k, professional").
- **Paleta**: 
    - `Background`: #030712 (Gray-950)
    - `Accent`: #06b6d4 (Cyan-500) a #8b5cf6 (Purple-500)
    - `Surface`: rgba(255, 255, 255, 0.1) con 28px blur.

## 5. Semillas de Lógica y Tokens
- **Componentes Clave**: `LiquidHero`, `GlassServiceCard`, `OrganicSectionDivider`, `RefractionFilter`.
- **Tokens Candidatos**: `--glass-blur: 28px`, `--glass-opacity: 0.12`, `--iridescent-gradient: linear-gradient(90deg, #00f2fe, #4facfe, #a855f7)`.

## 6. Gate Habilitado
- [x] T3: Idear completado. Habilita T3: Spec & Design (Lógica/Tokens).
