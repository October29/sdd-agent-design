# Ideation: disenar-landing-page-con-texturas-de-cristal-refra

## 1. Variantes Propuestas

### [A] El Objeto Primordial (Foco en el Producto)
- **Descripción**: Una landing page ultra-minimalista donde un único objeto de cristal (ej: una gema geométrica o un frasco de perfume abstracto) ocupa el centro. El scroll no mueve la página, sino que rota el objeto y cambia el color del fondo.
- **Pros**: Impacto visual inmediato, navegación extremadamente simple.
- **Cons**: Menos espacio para contenido informativo detallado.
- **Activos**: Modelos 3D de alta complejidad geométrica (facetados para maximizar la refracción).

### [B] El Prisma de Información (Estructura Disruptiva) - RECOMENDADA
- **Descripción**: El contenido de la web vive "detrás" de una gran placa de cristal que cubre el 80% de la pantalla. Al mover el mouse, la placa se inclina y refracta el texto y las imágenes que están debajo, creando un efecto de "lente" interactiva que magnifica o distorsiona el contenido según la posición.
- **Pros**: Resuelve directamente el dolor de "interfaz viva", convierte la lectura en una experiencia sensorial.
- **Cons**: Requiere un manejo cuidadoso de la legibilidad (usar máscaras de enfoque).
- **Activos**: Tipografía Geist Mono, imágenes arquitectónicas abstractas (minimalistas, concreto, sombras).

### [C] Fluidez Etérea (Enfoque Sensorial)
- **Descripción**: La interfaz es una serie de burbujas de cristal líquido que flotan y se fusionan (metaballs 3D). Cada burbuja contiene una sección de la landing. La refracción ocurre entre las burbujas, creando un efecto subacuático/espacial.
- **Pros**: Extremadamente moderno y único.
- **Cons**: Alta carga cognitiva y técnica; riesgo de fatiga visual.
- **Activos**: Shaders de irisación (efecto aceite/jabón) combinados con refracción.

## 2. Comparativa

| Criterio | Variante A | Variante B | Variante C |
|----------|------------|------------|------------|
| Viabilidad | 5 | 4 | 3 |
| Impacto UX | 4 | 5 | 5 |
| Esfuerzo   | L | M | H |

## 3. Decisión y Justificación
- **Seleccionada**: **Variante B (El Prisma de Información)**
- **Por qué**: Ataca directamente el HMW al transformar la navegación plana en una interacción táctil-visual. Al poner el cristal *sobre* el contenido, obligamos a que toda la interfaz sea interactiva y refractiva, no solo un objeto decorativo. Es la mejor forma de demostrar que no son "simples difuminados" sino una física de luz real que afecta a la información.

## 4. Semillas de Lógica y Tokens
- **Componentes Clave**: `RefractionLens`, `ContentLayer`, `LightEmitter`
- **Tokens Candidatos**: 
  - `refraction-ior: 1.45` (Standard Glass)
  - `glass-thickness: 0.5`
  - `bg-mesh-primary: #1a1a1a`
  - `accent-light: #ffffff`
  - `rounding-glass: 0px` (Rigidez técnica para enfatizar el corte del cristal)

## 5. Gate Habilitado
- [x] T3: Idear completado. Habilita T3: Spec & Design (Lógica/Tokens).
