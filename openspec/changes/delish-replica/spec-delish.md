# Specification: Delish Restaurant Home One

## Context
Diseño moderno de restaurante con estética de alta gama, contrastes fuertes y tipografía geométrica.

## Functional Scenarios

### Scenario: Hero Section Rendering
**Given** que el usuario carga la página
**Then** el Hero debe mostrar el título "Its Great Time For Good Taste Of Food" en Jost Bold (72px)
**And** el CTA "See Menu" debe tener el color `#FF9F0D` y una animación de muelle al pasar el ratón.

### Scenario: Food Category Grid
**Given** la sección de categorías
**Then** debe haber un grid de 4 cards (Fast Food, Burger, Drinks, Pizza)
**And** cada card debe usar una jerarquía visual clara con fondos suaves y bordes de alta fidelidad.

### Scenario: High-Fidelity Refinement
**Given** cualquier elemento interactivo
**Then** se debe aplicar un `transform: scale(0.97)` en `:active` (Kowalski principle)
**And** los colores deben ser calculados en el espacio OKLCH para máxima vibrancia.

## Design Tokens (Source of Truth)
- **Brand Orange**: `oklch(76.71% 0.185 81.39)` (#FF9F0D)
- **Deep Black**: `oklch(15.2% 0.01 260)` (#0D0D0D)
- **Base Grid**: 8px
- **Font**: Jost (Variable)
