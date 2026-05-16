# UI Specification: addon-ia-inteligencia-viva

## Purpose
Definir la interfaz de usuario para la nueva presencia web de Addon.ai, integrando el contenido corporativo con la estética "Inteligencia Viva" (Liquid Glass).

## Requirements

### Requirement: Glass Hero Section
La sección Hero SHALL presentar la propuesta de valor principal utilizando tipografía iridiscente y un fondo dinámico de cristal.

#### Scenario: Hero Rendering
- GIVEN el usuario accede a la URL raíz.
- WHEN la página carga.
- THEN el sistema SHALL mostrar el eslogan "EL PUENTE HACIA LA EFICIENCIA INTELIGENTE" con un gradiente animado.
- AND SHALL renderizar el `Logo_cuadrado_principal_AOIA001.png` con un filtro de refracción SVG en segundo plano.

### Requirement: Dynamic Content Layout
El contenido corporativo (Desafíos, Solución, Pilares) SHALL distribuirse en un layout asimétrico que utilice capas de cristal para la jerarquía visual.

#### Scenario: Challenge Cards Display
- GIVEN la sección de "Desafíos del Mercado".
- WHEN el usuario hace scroll.
- THEN el sistema SHALL presentar 4 tarjetas con `backdrop-filter: blur(28px)`.
- AND cada tarjeta SHALL mostrar un icono representativo con contraste APCA Lc ≥ 60.

### Requirement: Interactive Service Packages
Los paquetes de servicios (Discovery, Build, Analyze, Operate) SHALL ser interactivos y visualmente reactivos.

#### Scenario: Service Hover State
- GIVEN el catálogo de servicios.
- WHEN el usuario pasa el cursor sobre un servicio.
- THEN la tarjeta SHALL incrementar su saturación y luminosidad del borde.
- AND SHALL mostrar un sutil efecto de "brillo de cristal" mediante un gradiente móvil.

### Requirement: Brand Integration
Los activos de marca en la carpeta `ADDONAI/` MUST integrarse respetando el contraste visual.

#### Scenario: Navigation Logo
- GIVEN el Sticky Header.
- WHEN se visualiza en un monitor.
- THEN el sistema SHALL utilizar `Logo_horizontal_negro_AOIA001.png`.
- AND el fondo del header SHALL mantener una transparencia que permita ver el contenido inferior con desenfoque.

## Non-Functional Requirements
- **Performance**: El First Contentful Paint SHOULD ser < 1.5s a pesar de los filtros SVG.
- **Accessibility**: Todo el texto de cuerpo MUST tener un contraste APCA Lc ≥ 75 sobre el fondo de cristal.

## Gate Habilitado
- [x] T3: Spec completado. Habilita T3: Design (Arquitectura técnica).
